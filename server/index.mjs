import 'dotenv/config';
import express from 'express';
import mysql from 'mysql2/promise';
import bcrypt from 'bcryptjs';
import { createHash, randomBytes, randomInt } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { codeEmailTemplate, welcomeEmailTemplate } from './emailTemplates.mjs';

const app = express();
const port = Number(process.env.API_PORT || 4001);
const defaultAppOrigins = [
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'https://tesla-eq8o.onrender.com',
];
const appOrigins = [...new Set([
  ...defaultAppOrigins,
  ...(process.env.APP_ORIGIN || '').split(',')
    .map((origin) => origin.trim().replace(/\/$/, ''))
    .filter(Boolean),
])];
const appOrigin = appOrigins[0];
const authSecret = process.env.AUTH_SECRET;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

if (!process.env.MYSQL_URL || !process.env.RESEND_API_KEY || !process.env.EMAIL_FROM || !authSecret) {
  throw new Error('Set MYSQL_URL, RESEND_API_KEY, EMAIL_FROM, and AUTH_SECRET in .env before starting the backend.');
}

const connectionUrl = new URL(process.env.MYSQL_URL);
const sslCaValue = process.env.MYSQL_SSL_CA?.replace(/\\n/g, '\n').trim();
const sslCaFile = process.env.MYSQL_SSL_CA_FILE?.trim()
  || (sslCaValue && !sslCaValue.includes('-----BEGIN CERTIFICATE-----') ? sslCaValue : '');
const sslCa = sslCaValue?.includes('-----BEGIN CERTIFICATE-----')
  ? sslCaValue
  : (sslCaFile ? readFileSync(path.resolve(sslCaFile), 'utf8') : '');
const useSsl = process.env.MYSQL_SSL !== 'false';
const pool = mysql.createPool({
  host: connectionUrl.hostname,
  port: Number(connectionUrl.port || 3306),
  user: decodeURIComponent(connectionUrl.username),
  password: decodeURIComponent(connectionUrl.password),
  database: decodeURIComponent(connectionUrl.pathname.replace(/^\//, '')),
  waitForConnections: true,
  connectionLimit: 8,
  queueLimit: 0,
  ssl: useSsl ? (sslCa ? { ca: sslCa, rejectUnauthorized: true } : { rejectUnauthorized: true }) : undefined,
  dateStrings: true,
});

app.use(express.json({ limit: '20kb' }));
app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && !appOrigins.includes(origin)) return res.status(403).json({ error: 'Origin not allowed.' });
  if (origin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  }
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

const hits = new Map();
app.use('/api/auth', (req, res, next) => {
  if (req.method === 'GET' && /^\/session\/?$/.test(req.path)) return next();
  const key = `${req.ip}:${req.path}`;
  const now = Date.now();
  const previous = hits.get(key);
  if (previous && now - previous.start < 60_000 && previous.count >= 12) {
    return res.status(429).json({ error: 'Please wait a moment before trying again.' });
  }
  hits.set(key, previous && now - previous.start < 60_000
    ? { start: previous.start, count: previous.count + 1 }
    : { start: now, count: 1 });
  next();
});

const digest = (value) => createHash('sha256').update(value).digest('hex');
const codeDigest = (userId, purpose, code) => digest(`${authSecret}:${userId}:${purpose}:${code}`);
const cleanEmail = (email) => String(email || '').trim().toLowerCase();
const validEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254;

async function sendEmail(to, template) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: process.env.EMAIL_FROM, to: [to], subject: template.subject, html: template.html, text: template.text }),
  });
  if (!response.ok) {
    const detail = await response.text();
    console.error('Resend request failed:', response.status, detail.slice(0, 500));
    throw new Error('Email delivery failed. Check the Resend key, sender, and domain verification.');
  }
}

async function issueCode(user, purpose) {
  const code = String(randomInt(0, 1_000_000)).padStart(6, '0');
  await pool.execute('DELETE FROM auth_codes WHERE user_id = ? AND purpose = ?', [user.id, purpose]);
  await pool.execute(
    'INSERT INTO auth_codes (user_id, purpose, code_hash, expires_at) VALUES (?, ?, ?, DATE_ADD(UTC_TIMESTAMP(), INTERVAL 10 MINUTE))',
    [user.id, purpose, codeDigest(user.id, purpose, code)],
  );
  await sendEmail(user.email, codeEmailTemplate({ firstName: user.first_name, code, purpose }));
}

async function consumeCode(userId, purpose, code) {
  const [rows] = await pool.execute(
    'SELECT id, code_hash, expires_at, attempts FROM auth_codes WHERE user_id = ? AND purpose = ? ORDER BY id DESC LIMIT 1',
    [userId, purpose],
  );
  const record = rows[0];
  if (!record || new Date(`${record.expires_at}Z`).getTime() <= Date.now() || record.attempts >= 5) {
    if (record) await pool.execute('DELETE FROM auth_codes WHERE id = ?', [record.id]);
    return false;
  }
  const matches = codeDigest(userId, purpose, code) === record.code_hash;
  if (!matches) {
    await pool.execute('UPDATE auth_codes SET attempts = attempts + 1 WHERE id = ?', [record.id]);
    return false;
  }
  await pool.execute('DELETE FROM auth_codes WHERE id = ?', [record.id]);
  return true;
}

app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.post('/api/auth/signup', async (req, res) => {
  try {
    const body = req.body || {};
    const email = cleanEmail(body.email);
    const password = String(body.password || '');
    const fields = ['firstName', 'lastName', 'gender', 'dateOfBirth', 'country', 'currency', 'phone'];
    if (!validEmail(email) || password.length < 8 || fields.some((field) => !String(body[field] || '').trim())) {
      return res.status(400).json({ error: 'Please complete all required fields and use a valid email and password of at least 8 characters.' });
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(body.dateOfBirth) || new Date(`${body.dateOfBirth}T00:00:00Z`) >= new Date()) {
      return res.status(400).json({ error: 'Enter a valid date of birth.' });
    }
    const [existing] = await pool.execute('SELECT id, email_verified FROM users WHERE email = ? LIMIT 1', [email]);
    if (existing[0]?.email_verified) return res.status(409).json({ error: 'An account with that email already exists.' });

    const passwordHash = await bcrypt.hash(password, 12);
    let userId;
    if (existing[0]) {
      userId = existing[0].id;
      await pool.execute(
        `UPDATE users SET password_hash = ?, first_name = ?, last_name = ?, gender = ?, date_of_birth = ?, country = ?, currency = ?, phone = ?, referral_code = ? WHERE id = ?`,
        [passwordHash, body.firstName.trim(), body.lastName.trim(), body.gender, body.dateOfBirth, body.country.trim(), body.currency, body.phone.trim(), body.referralCode?.trim() || null, userId],
      );
    } else {
      const [result] = await pool.execute(
        `INSERT INTO users (email, password_hash, first_name, last_name, gender, date_of_birth, country, currency, phone, referral_code) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [email, passwordHash, body.firstName.trim(), body.lastName.trim(), body.gender, body.dateOfBirth, body.country.trim(), body.currency, body.phone.trim(), body.referralCode?.trim() || null],
      );
      userId = result.insertId;
    }
    const [userRows] = await pool.execute('SELECT id, email, first_name FROM users WHERE id = ?', [userId]);
    await issueCode(userRows[0], 'signup');
    return res.status(201).json({ ok: true, email, message: 'A verification code was sent to your email.' });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'An account with that email already exists.' });
    console.error('Signup failed:', error.message);
    return res.status(503).json({ error: error.message || 'Could not create the account right now.' });
  }
});

app.post('/api/auth/verify-email', async (req, res) => {
  const email = cleanEmail(req.body?.email);
  const code = String(req.body?.code || '');
  if (!validEmail(email) || !/^\d{6}$/.test(code)) return res.status(400).json({ error: 'Enter a valid email and 6-digit code.' });
  try {
    const [rows] = await pool.execute('SELECT id, email, first_name, email_verified FROM users WHERE email = ? LIMIT 1', [email]);
    const user = rows[0];
    if (!user || !(await consumeCode(user.id, 'signup', code))) return res.status(400).json({ error: 'The code is invalid or expired. Request a new code and try again.' });
    await pool.execute('UPDATE users SET email_verified = TRUE WHERE id = ?', [user.id]);
    const sessionToken = randomBytes(32).toString('base64url');
    await pool.execute('INSERT INTO user_sessions (user_id, token_hash, expires_at) VALUES (?, ?, DATE_ADD(UTC_TIMESTAMP(), INTERVAL 7 DAY))', [user.id, digest(sessionToken)]);
    try { await sendEmail(user.email, welcomeEmailTemplate({ firstName: user.first_name })); }
    catch (error) { console.error('Welcome email failed after account creation:', error.message); }
    return res.json({ ok: true, sessionToken, user: { id: user.id, email: user.email, firstName: user.first_name }, message: 'Email verified. Your account is ready.' });
  } catch (error) {
    console.error('Email verification failed:', error.message);
    return res.status(503).json({ error: 'Could not verify the account right now.' });
  }
});

app.post('/api/auth/resend-signup-code', async (req, res) => {
  const email = cleanEmail(req.body?.email);
  if (!validEmail(email)) return res.status(400).json({ error: 'Enter a valid email address.' });
  try {
    const [rows] = await pool.execute('SELECT id, email, first_name, email_verified FROM users WHERE email = ? LIMIT 1', [email]);
    if (rows[0] && !rows[0].email_verified) await issueCode(rows[0], 'signup');
    return res.json({ ok: true, message: 'If the account is waiting for verification, a new code has been sent.' });
  } catch (error) {
    console.error('Resending signup code failed:', error.message);
    return res.status(503).json({ error: 'Could not resend the code right now.' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const email = cleanEmail(req.body?.email);
  const password = String(req.body?.password || '');
  if (!validEmail(email) || !password) return res.status(400).json({ error: 'Enter your email and password.' });
  try {
    const [rows] = await pool.execute('SELECT id, email, first_name, password_hash, email_verified FROM users WHERE email = ? LIMIT 1', [email]);
    const user = rows[0];
    if (!user || !(await bcrypt.compare(password, user.password_hash))) return res.status(401).json({ error: 'Email or password is incorrect.' });
    if (!user.email_verified) return res.status(403).json({ error: 'Verify your email before signing in.' });
    await issueCode(user, 'login');
    return res.json({ ok: true, email, message: 'A sign-in code was sent to your email.' });
  } catch (error) {
    console.error('Login request failed:', error.message);
    return res.status(503).json({ error: 'Could not sign in right now.' });
  }
});

app.post('/api/auth/verify-login', async (req, res) => {
  const email = cleanEmail(req.body?.email);
  const code = String(req.body?.code || '');
  if (!validEmail(email) || !/^\d{6}$/.test(code)) return res.status(400).json({ error: 'Enter a valid email and 6-digit code.' });
  try {
    const [rows] = await pool.execute('SELECT id, email, first_name FROM users WHERE email = ? AND email_verified = TRUE LIMIT 1', [email]);
    const user = rows[0];
    if (!user || !(await consumeCode(user.id, 'login', code))) return res.status(400).json({ error: 'The code is invalid or expired. Sign in again to request a new code.' });
    const sessionToken = randomBytes(32).toString('base64url');
    await pool.execute('INSERT INTO user_sessions (user_id, token_hash, expires_at) VALUES (?, ?, DATE_ADD(UTC_TIMESTAMP(), INTERVAL 7 DAY))', [user.id, digest(sessionToken)]);
    return res.json({ ok: true, sessionToken, user: { id: user.id, email: user.email, firstName: user.first_name } });
  } catch (error) {
    console.error('Login verification failed:', error.message);
    return res.status(503).json({ error: 'Could not verify the sign-in code right now.' });
  }
});

app.get('/api/auth/session', async (req, res) => {
  const authorization = String(req.headers.authorization || '');
  const token = authorization.startsWith('Bearer ') ? authorization.slice(7).trim() : '';
  if (!token || token.length > 200) return res.status(401).json({ error: 'Sign in to continue.' });
  try {
    const [rows] = await pool.execute(
      `SELECT u.id, u.email, u.first_name AS firstName, u.last_name AS lastName,
              u.date_of_birth AS dateOfBirth, u.country
       FROM user_sessions s JOIN users u ON u.id = s.user_id
       WHERE s.token_hash = ? AND s.expires_at > UTC_TIMESTAMP() AND u.email_verified = TRUE LIMIT 1`,
      [digest(token)],
    );
    if (!rows[0]) return res.status(401).json({ error: 'Your session expired. Sign in again.' });
    return res.json({ ok: true, user: rows[0] });
  } catch (error) {
    console.error('Session lookup failed:', error.message);
    return res.status(503).json({ error: 'Could not load your account right now.' });
  }
});

app.post('/api/auth/profile', async (req, res) => {
  const authorization = String(req.headers.authorization || '');
  const token = authorization.startsWith('Bearer ') ? authorization.slice(7).trim() : '';
  if (!token || token.length > 200) return res.status(401).json({ error: 'Sign in to continue.' });
  const firstName = String(req.body?.firstName || '').trim();
  const lastName = String(req.body?.lastName || '').trim();
  const country = String(req.body?.country || '').trim();
  const dateOfBirth = String(req.body?.dateOfBirth || '').trim();
  if (!firstName || !lastName || !country || !/^\d{4}-\d{2}-\d{2}$/.test(dateOfBirth) || new Date(`${dateOfBirth}T00:00:00Z`) >= new Date()) {
    return res.status(400).json({ error: 'Enter your first name, last name, country, and a valid date of birth.' });
  }
  try {
    const [sessions] = await pool.execute('SELECT user_id FROM user_sessions WHERE token_hash = ? AND expires_at > UTC_TIMESTAMP() LIMIT 1', [digest(token)]);
    if (!sessions[0]) return res.status(401).json({ error: 'Your session expired. Sign in again.' });
    await pool.execute('UPDATE users SET first_name = ?, last_name = ?, country = ?, date_of_birth = ? WHERE id = ?', [firstName, lastName, country, dateOfBirth, sessions[0].user_id]);
    return res.json({ ok: true, user: { firstName, lastName, country, dateOfBirth } });
  } catch (error) {
    console.error('Profile update failed:', error.message);
    return res.status(503).json({ error: 'Could not save your profile right now.' });
  }
});

app.post('/api/auth/logout', async (req, res) => {
  const authorization = String(req.headers.authorization || '');
  const token = authorization.startsWith('Bearer ') ? authorization.slice(7).trim() : '';
  if (token) {
    try { await pool.execute('DELETE FROM user_sessions WHERE token_hash = ?', [digest(token)]); }
    catch (error) { console.error('Logout failed:', error.message); }
  }
  return res.json({ ok: true });
});

app.post('/api/auth/forgot-password', async (req, res) => {
  const email = cleanEmail(req.body?.email);
  if (!validEmail(email)) return res.status(400).json({ error: 'Enter a valid email address.' });
  try {
    const [rows] = await pool.execute('SELECT id, email, first_name, email_verified FROM users WHERE email = ? LIMIT 1', [email]);
    if (rows[0]?.email_verified) await issueCode(rows[0], 'password_reset');
    return res.json({ ok: true, message: 'If a verified account exists for that email, a password reset code has been sent.' });
  } catch (error) {
    console.error('Password reset request failed:', error.message);
    return res.status(503).json({ error: 'Could not send a reset code right now.' });
  }
});

app.post('/api/auth/reset-password', async (req, res) => {
  const email = cleanEmail(req.body?.email);
  const code = String(req.body?.code || '');
  const password = String(req.body?.password || '');
  if (!validEmail(email) || !/^\d{6}$/.test(code) || password.length < 8) return res.status(400).json({ error: 'Enter the 6-digit code and a password of at least 8 characters.' });
  try {
    const [rows] = await pool.execute('SELECT id FROM users WHERE email = ? AND email_verified = TRUE LIMIT 1', [email]);
    const user = rows[0];
    if (!user || !(await consumeCode(user.id, 'password_reset', code))) return res.status(400).json({ error: 'The code is invalid or expired. Request a new code and try again.' });
    await pool.execute('UPDATE users SET password_hash = ? WHERE id = ?', [await bcrypt.hash(password, 12), user.id]);
    await pool.execute('DELETE FROM user_sessions WHERE user_id = ?', [user.id]);
    return res.json({ ok: true, message: 'Password updated. You can sign in now.' });
  } catch (error) {
    console.error('Password reset failed:', error.message);
    return res.status(503).json({ error: 'Could not reset the password right now.' });
  }
});

async function start() {
  const schema = await readFile(path.join(__dirname, 'schema.sql'), 'utf8');
  for (const statement of schema.split(';').map((part) => part.trim()).filter(Boolean)) await pool.query(statement);
  app.listen(port, () => console.log(`Auth API listening on http://localhost:${port}`));
}

start().catch((error) => {
  console.error('Backend startup failed:', error.message);
  process.exit(1);
});

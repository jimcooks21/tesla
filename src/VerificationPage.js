import { useState } from 'react';
import { authRequest } from './authApi';
import { SiteFooter, SiteHeader } from './CompanyPages';
import './VerificationPage.css';

export default function VerificationPage() {
  const query = new URLSearchParams(window.location.search);
  const purpose = query.get('purpose') === 'login' ? 'login' : 'signup';
  const requestedDestination = query.get('next') || '/dashboard';
  const destination = requestedDestination.startsWith('/dashboard') && !requestedDestination.startsWith('//')
    ? requestedDestination
    : '/dashboard';
  const [code, setCode] = useState('');
  const [notice, setNotice] = useState('');
  const [sentMessage, setSentMessage] = useState(purpose === 'login' ? 'A sign-in code has been sent to your email.' : 'A 6-digit verification code has been sent to your email.');
  const [working, setWorking] = useState(false);
  const [email] = useState(() => query.get('email') || (() => {
    try { return sessionStorage.getItem('tesla-verification-email') || 'your email address'; }
    catch { return 'your email address'; }
  })());

  const updateCode = (event) => {
    setCode(event.target.value.replace(/\D/g, '').slice(0, 6));
    setNotice('');
  };

  const submit = async (event) => {
    event.preventDefault();
    if (working || code.length !== 6) return;
    setWorking(true);
    setNotice('');
    try {
      if (purpose === 'login') {
        const result = await authRequest('verify-login', { email, code });
        try { localStorage.setItem('tesla-session-token', result.sessionToken); } catch { /* Storage may be unavailable. */ }
        window.location.assign(destination);
      } else {
        const result = await authRequest('verify-email', { email, code });
        try { localStorage.setItem('tesla-session-token', result.sessionToken); } catch { /* Storage may be unavailable. */ }
        setNotice('Email verified. Your account is ready. Redirecting to your dashboard…');
        window.setTimeout(() => window.location.assign('/dashboard'), 700);
      }
    } catch (error) {
      setNotice(error.message);
      setWorking(false);
    }
  };

  const resend = async () => {
    if (working) return;
    setWorking(true);
    setNotice('');
    try {
      const result = await authRequest('resend-signup-code', { email });
      setCode('');
      setSentMessage(result.message);
      setNotice('A new verification code has been requested.');
    } catch (error) {
      setNotice(error.message);
    } finally {
      setWorking(false);
    }
  };

  const isSignup = purpose === 'signup';
  return <div className="login-site verify-site">
    <SiteHeader />
    <main className="verify-main">
      <div className="verify-glow" aria-hidden="true" />
      <div className="verify-content">
        <div className="verify-brand"><a href="/invest">Meta <span>Wealth</span></a></div>
        <section className="verify-card">
          <div className="verify-heading">
            <a className="verify-back" href={isSignup ? '/invest/signup' : '/invest/login'}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>Back</a>
            <h1>{isSignup ? 'Verify your email' : 'Verify your sign in'}</h1>
            <p>Enter the 6-digit code sent to {email}</p>
            <div className="verify-sent" role="status">{sentMessage}</div>
          </div>
          <form className="verify-form" onSubmit={submit}>
            <label htmlFor="verification-code">6-Digit Code</label>
            <input id="verification-code" name="code" type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength="6" placeholder="000000" value={code} onChange={updateCode} required />
            <div className="verify-help"><p><strong>Can't find the email?</strong> Check your <b>spam</b> or <b>junk</b> folder. The code expires in 10 minutes.</p></div>
            <button className="verify-submit" type="submit" disabled={code.length !== 6 || working}>{working && <span className="auth-spinner" aria-hidden="true" />}{working ? 'Verifying…' : isSignup ? 'Verify & Create Account' : 'Verify & Sign In'}</button>
            {isSignup ? <button className="verify-resend" type="button" onClick={resend} disabled={working}>{working ? 'Sending…' : 'Resend Code'}</button> : <a className="verify-resend verify-resend-link" href="/invest/login">Back to Sign In</a>}
            {notice && <p className="verify-notice" role="status">{notice}</p>}
          </form>
          <div className="verify-divider"><span/><b>or</b><span/></div>
          <p className="verify-login">Already have an account? <a href="/invest/login">Sign in</a></p>
        </section>
      </div>
    </main>
    <SiteFooter />
  </div>;
}

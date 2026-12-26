const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]));

const codeLabels = {
  signup: 'Verify your email',
  login: 'Your sign-in code',
  password_reset: 'Reset your password',
};
const appOrigin = (process.env.APP_ORIGIN || 'http://localhost:4000').split(',')[0].trim();

function emailShell(content, footerText) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="x-apple-disable-message-reformatting">
  <title>Tesla Inc</title>
</head>
<body style="margin:0;padding:0;width:100%;background-color:#ffffff;color:#ffffff;font-family:Arial,Helvetica,sans-serif;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:collapse;background-color:#ffffff;">
    <tr>
      <td align="center" style="padding:24px 12px;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;border-collapse:separate;border-spacing:0;background-color:#0b0b0b;border:1px solid #252525;border-radius:12px;overflow:hidden;">
          <tr><td style="padding:32px 28px 12px;">
            <div style="font-size:22px;line-height:1.3;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:#ffffff;">Tesla <span style="color:#e82127;">Inc</span></div>
            <div style="padding-top:6px;font-size:12px;line-height:1.5;letter-spacing:2px;text-transform:uppercase;color:#777777;">Investment Platform</div>
          </td></tr>
          <tr><td style="padding:8px 28px 0;"><div style="height:1px;line-height:1px;background-color:#252525;font-size:1px;">&nbsp;</div></td></tr>
          <tr><td style="padding:24px 28px 24px;">${content}</td></tr>
          <tr><td style="padding:0 28px;"><div style="height:1px;line-height:1px;background-color:#3a3a3a;font-size:1px;">&nbsp;</div></td></tr>
          <tr><td style="padding:16px 28px 24px;color:#999999;font-size:11px;line-height:1.6;">${footerText}</td></tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function codeEmailTemplate({ firstName, code, purpose }) {
  const label = codeLabels[purpose] || 'Your security code';
  const safeName = escapeHtml(firstName || 'there');
  const codeType = purpose === 'signup' ? 'Verification Code' : purpose === 'login' ? 'Sign-in Code' : 'Password Reset Code';
  const action = purpose === 'signup' ? 'verify your email and complete account setup' : purpose === 'login' ? 'finish signing in' : 'continue resetting your password';
  const html = emailShell(`
    <h1 style="margin:0 0 12px;color:#ffffff;font-size:23px;line-height:1.3;font-weight:700;">${label}, ${safeName}</h1>
    <p style="margin:0 0 22px;color:#b7b7b7;font-size:15px;line-height:1.7;">Use the code below to ${action}. If you did not request this code, you can ignore this email.</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:separate;border-spacing:0;background-color:#121212;border:1px solid #303030;border-radius:9px;">
      <tr><td align="center" style="padding:22px 14px 8px;color:#999999;font-size:12px;line-height:1.5;letter-spacing:1.5px;text-transform:uppercase;">${codeType}</td></tr>
      <tr><td align="center" style="padding:0 10px 22px;color:#ffffff;font-family:Consolas,Monaco,monospace;font-size:36px;line-height:1.4;font-weight:700;letter-spacing:8px;">${escapeHtml(code)}</td></tr>
    </table>
    <p style="margin:22px 0 0;color:#999999;font-size:13px;line-height:1.7;">This code expires in <strong style="color:#ffffff;">10 minutes</strong>. For your security, never share it with anyone.</p>`,
    'This message was sent because of an account request. Please do not share your security code.');
  return {
    subject: `${label} — Tesla Inc`,
    html,
    text: `${label}, ${firstName || 'there'}\n\nUse this code to ${action}: ${code}\n\nIt expires in 10 minutes. Never share it with anyone.`,
  };
}

export function welcomeEmailTemplate({ firstName }) {
  const safeName = escapeHtml(firstName || 'there');
  const loginUrl = escapeHtml(`${appOrigin}/invest/login`);
  const html = emailShell(`
    <h1 style="margin:0 0 12px;color:#ffffff;font-size:24px;line-height:1.3;font-weight:700;">Welcome, ${safeName}</h1>
    <p style="margin:0 0 22px;color:#b7b7b7;font-size:15px;line-height:1.7;">Your email has been verified and your account has been created. You can now sign in to access your account.</p>
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;border-spacing:0;">
      <tr><td align="center" bgcolor="#e82127" style="border-radius:999px;background-color:#e82127;">
        <a href="${loginUrl}" style="display:inline-block;padding:15px 26px;color:#ffffff;text-decoration:none;font-size:14px;line-height:1.2;font-weight:700;letter-spacing:1px;">SIGN IN</a>
      </td></tr>
    </table>
    <p style="margin:24px 0 0;color:#999999;font-size:13px;line-height:1.7;">If you did not create this account, contact support.</p>`,
    'This message was sent because you created an account.');
  return {
    subject: 'Welcome to Tesla Inc',
    html,
    text: `Welcome, ${firstName || 'there'}! Your email has been verified and your account has been created. Sign in at ${loginUrl}. If you did not create this account, contact support.`,
  };
}

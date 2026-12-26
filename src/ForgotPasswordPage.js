import { useState } from 'react';
import { authRequest } from './authApi';
import { SiteFooter, SiteHeader } from './CompanyPages';
import './ForgotPasswordPage.css';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [step, setStep] = useState('email');
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [working, setWorking] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    if (working) return;
    setWorking(true);
    setError('');
    setNotice('');
    try {
      if (step === 'email') {
        const result = await authRequest('forgot-password', { email });
        setStep('reset');
        setNotice(result.message);
      } else {
        const result = await authRequest('reset-password', { email, code, password });
        setNotice(result.message);
        window.setTimeout(() => window.location.assign('/invest/login'), 1200);
      }
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setWorking(false);
    }
  };

  return <div className="login-site forgot-site">
    <SiteHeader />
    <main className="forgot-main">
      <div className="forgot-glow" aria-hidden="true" />
      <div className="forgot-content">
        <div className="forgot-brand"><a href="/invest">Meta <span>Wealth</span></a></div>
        <section className="forgot-card">
          <a className="forgot-back" href="/invest/login"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>Back to Login</a>
          <div className="forgot-heading"><h1>{step === 'email' ? 'Reset Password' : 'Set a New Password'}</h1><p>{step === 'email' ? 'Enter your email to receive a recovery code.' : `Enter the 6-digit code sent to ${email}, then choose a new password.`}</p></div>
          <form className="forgot-form" onSubmit={submit}>
            <label htmlFor="forgot-email">Email Address</label>
            <input id="forgot-email" name="email" type="email" autoComplete="email" required placeholder="john.doe@example.com" value={email} onChange={(event) => setEmail(event.target.value)} readOnly={step === 'reset'} />
            {step === 'reset' && <>
              <label htmlFor="forgot-code">6-Digit Code</label>
              <input id="forgot-code" name="code" type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength="6" required placeholder="000000" value={code} onChange={(event) => setCode(event.target.value.replace(/\D/g, '').slice(0, 6))} />
              <label htmlFor="forgot-new-password">New Password</label>
              <input id="forgot-new-password" name="new-password" type="password" autoComplete="new-password" minLength="8" required placeholder="Min. 8 characters" value={password} onChange={(event) => setPassword(event.target.value)} />
            </>}
            {error && <p className="auth-error" role="alert">{error}</p>}
            {notice && <p className="forgot-notice" role="status">{notice}</p>}
            <button type="submit" disabled={working}>{working && <span className="auth-spinner" aria-hidden="true" />}{working ? (step === 'email' ? 'Sending Code…' : 'Updating Password…') : (step === 'email' ? 'Send Recovery Code' : 'Set New Password')}</button>
          </form>
        </section>
      </div>
    </main>
    <SiteFooter />
  </div>;
}

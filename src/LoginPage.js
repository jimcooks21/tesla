import { useState } from 'react';
import { authRequest } from './authApi';
import './LoginPage.css';

function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const submitLogin = async (event) => {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setFormError('');
    const form = new FormData(event.currentTarget);
    const email = String(form.get('email') || '').trim().toLowerCase();
    const requestedDestination = new URLSearchParams(window.location.search).get('next') || '/dashboard';
    const destination = requestedDestination.startsWith('/dashboard') && !requestedDestination.startsWith('//')
      ? requestedDestination
      : '/dashboard';
    try {
      await authRequest('login', Object.fromEntries(form.entries()));
      try { sessionStorage.setItem('tesla-verification-email', email); } catch { /* Storage may be unavailable. */ }
      window.location.assign(`/invest/verify-email?email=${encodeURIComponent(email)}&purpose=login&next=${encodeURIComponent(destination)}`);
    } catch (error) {
      setFormError(error.message);
      setSubmitting(false);
    }
  };

  return (
    <main className="login-site">
      <header className="login-header">
        <div className="login-header-inner">
          <a className="login-wordmark" href="/invest">Tesla <span>Inc</span></a>
          <nav className={menuOpen ? 'login-nav is-open' : 'login-nav'} aria-label="Main navigation">
            <a href="/how-it-works" onClick={() => setMenuOpen(false)}>How It Works</a>
            <a href="/ai-plans" onClick={() => setMenuOpen(false)}>AI Plans</a>
            <a href="/markets" onClick={() => setMenuOpen(false)}>Markets</a>
            <a className="login-mobile-link" href="/invest/login">Login</a>
            <a className="login-mobile-link" href="/invest/signup">Get Started</a>
          </nav>
          <div className="login-header-actions"><a href="/invest/login">Login</a><a className="login-get-started" href="/invest/signup">Get Started</a></div>
          <button className="login-menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}><span /><span /><span /></button>
        </div>
      </header>

      <section className="login-main">
        <div className="login-glow" aria-hidden="true" />
        <div className="login-content">
          <div className="login-brand-row"><a className="login-card-wordmark" href="/invest">Tesla <span>Inc</span></a></div>
          <div className="login-card">
            <div className="login-card-heading">
              <h1>Welcome back</h1>
              <p>Access your investment dashboard</p>
            </div>
            <form className="login-form" onSubmit={submitLogin}>
              <div className="login-field">
                <label htmlFor="login-email">Email Address</label>
                <input id="login-email" name="email" type="email" autoComplete="email" placeholder="john.doe@example.com" required />
              </div>
              <div className="login-field">
                <label htmlFor="login-password">Password</label>
                <div className="login-password-wrap">
                  <input id="login-password" name="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="••••••••" required />
                  <button type="button" className="login-show-password" onClick={() => setShowPassword((visible) => !visible)}>{showPassword ? 'Hide' : 'Show'}</button>
                </div>
              </div>
              <div className="login-forgot"><a href="/invest/forgot-password">Forgot password?</a></div>
              {formError && <p className="auth-error" role="alert">{formError}</p>}
              <button className="login-submit" type="submit" disabled={submitting}>{submitting && <span className="auth-spinner" aria-hidden="true" />}{submitting ? 'Sending Code…' : 'Sign In'}</button>
            </form>
            <div className="login-divider"><span /><b>or</b><span /></div>
            <p className="login-create-account">Don't have an account? <a href="/invest/signup">Create one</a></p>
          </div>
        </div>
      </section>

      <footer className="login-footer">
        <div className="login-footer-inner">
          <div className="login-footer-brand"><a className="login-wordmark" href="/invest">Tesla <span>Inc</span></a><p>AI-powered capital deployment across innovation-driven markets.</p></div>
          <div><h2>Platform</h2><a href="/invest">Invest</a><a href="/how-it-works">How It Works</a><a href="/markets">Markets</a><a href="/ai-plans">AI Plans</a><a href="/projects">Projects</a></div>
          <div><h2>Company</h2><a href="/about">About Us</a><a href="/careers">Careers</a><a href="/press">Press</a><a href="/contact">Contact</a></div>
          <div><h2>Legal</h2><a href="/terms">Terms of Service</a><a href="/privacy">Privacy Policy</a><a href="/compliance">Compliance</a></div>
        </div>
      </footer>
    </main>
  );
}

export default LoginPage;

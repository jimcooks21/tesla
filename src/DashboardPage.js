import { useEffect, useState } from 'react';
import { authRequest, getSessionToken } from './authApi';
import DashboardSections from './DashboardSections';
import './DashboardPage.css';

const navItems = [
  ['Dashboard', '/dashboard', 'dashboard'], ['Deposit', '/dashboard/deposit', 'deposit'],
  ['Withdraw', '/dashboard/withdraw', 'withdraw'], ['Buy Crypto', '/dashboard/buy-crypto', 'wallet'],
  ['Subscribe to Plan', '/dashboard/subscribe', 'bolt'], ['My Plans', '/dashboard/plans', 'plans'],
  ['My Projects', '/dashboard/projects', 'building'], ['Orders', '/dashboard/orders', 'bag'],
  ['Membership Card', '/dashboard/membership', 'card'], ['KYC', '/dashboard/kyc', 'verified'],
  ['Transactions', '/dashboard/transactions', 'transactions'], ['Settings', '/dashboard/settings', 'settings'],
  ['Connect Coinbase', '/dashboard/connect-coinbase', 'coinbase'], ['Referrals', '/dashboard/referrals', 'people'],
];

const iconPaths = {
  dashboard: ['M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6'],
  deposit: ['M12 6v6m0 0v6m0-6h6m-6 0H6'],
  withdraw: ['M20 12H4m8-8l-8 8 8 8'],
  wallet: ['M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z'],
  bolt: ['M13 10V3L4 14h7v7l9-11h-7z'],
  plans: ['M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10'],
  building: ['M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4'],
  bag: ['M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z'],
  card: ['M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z'],
  verified: ['M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'],
  transactions: ['M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4'],
  settings: ['M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z', 'M15 12a3 3 0 11-6 0 3 3 0 016 0z'],
  coinbase: ['M12 3a9 9 0 100 18 9 9 0 000-18z', 'M15.5 8.5a5 5 0 100 7'],
  people: ['M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'],
  logout: ['M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1'],
  profile: ['M16 7a4 4 0 11-8 0 4 4 0 018 0z', 'M12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'],
};

function DashboardIcon({ name }) {
  return <span className="dash-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{(iconPaths[name] || []).map((path) => <path d={path} key={path} />)}</svg></span>;
}

export default function DashboardPage({ path = '/dashboard' }) {
  const [user, setUser] = useState(null);
  const [profileName, setProfileName] = useState({ firstName: '', lastName: '' });
  const [status, setStatus] = useState('loading');
  const [menuOpen, setMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [dashboardView, setDashboardView] = useState('investment');

  useEffect(() => {
    document.querySelectorAll('.dashboard-section-switcher a').forEach((link) => {
      link.classList.toggle('active', (dashboardView === 'shopping' && link.textContent.trim() === 'Shopping') || (dashboardView !== 'shopping' && link.textContent.trim() === 'Investment'));
    });
  }, [path, dashboardView]);

  useEffect(() => {
    const handleDashboardNavigation = (event) => {
      const link = event.target.closest?.('a');
      if (!link || (link.getAttribute('href') !== '/shop' && !link.closest('.dashboard-section-switcher'))) return;
      event.preventDefault();
      setDashboardView(link.textContent.trim() === 'Shopping' || link.getAttribute('href') === '/shop' ? 'shopping' : 'investment');
    };
    document.addEventListener('click', handleDashboardNavigation);
    return () => document.removeEventListener('click', handleDashboardNavigation);
  }, [dashboardView]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const sidebar = document.querySelector('.dashboard-sidebar');
    let closeTimer;
    const resetCloseTimer = () => {
      window.clearTimeout(closeTimer);
      closeTimer = window.setTimeout(() => setMenuOpen(false), 2000);
    };
    const activityEvents = ['pointermove', 'pointerdown', 'touchstart', 'keydown', 'wheel'];
    activityEvents.forEach((eventName) => sidebar?.addEventListener(eventName, resetCloseTimer, { passive: true }));
    sidebar?.addEventListener('scroll', resetCloseTimer, { capture: true, passive: true });
    resetCloseTimer();
    return () => {
      window.clearTimeout(closeTimer);
      activityEvents.forEach((eventName) => sidebar?.removeEventListener(eventName, resetCloseTimer));
      sidebar?.removeEventListener('scroll', resetCloseTimer, true);
    };
  }, [menuOpen]);

  useEffect(() => {
    let active = true;
    if (!getSessionToken()) {
      window.location.replace(`/invest/login?next=${encodeURIComponent(path)}`);
      return () => { active = false; };
    }
    authRequest('session', undefined, 'GET').then((result) => {
      if (!active) return;
      setUser(result.user);
      setProfileName({ firstName: result.user?.firstName || '', lastName: result.user?.lastName || '' });
      setStatus('ready');
    }).catch((error) => {
      if (!active) return;
      if (error.status === 401) {
        try { localStorage.removeItem('tesla-session-token'); } catch { /* Storage may be unavailable. */ }
      }
      setStatus('error');
    });
    return () => { active = false; };
  }, [path]);

  const logout = async () => {
    try { await authRequest('logout', {}); } catch { /* Clear the local session even if the API is offline. */ }
    try { localStorage.removeItem('tesla-session-token'); } catch { /* Storage may be unavailable. */ }
    window.location.assign('/invest/login');
  };

  if (status === 'error') return <main className="dashboard-loading dashboard-load-error"><section><h1>Sign in to continue</h1><p>Your account session needs to be refreshed.</p><a href={`/invest/login?next=${encodeURIComponent(path)}`}>Sign in again</a></section></main>;
  if (status !== 'ready') return <main className="dashboard-loading"><span className="dashboard-spinner" />Loading your account…</main>;

  return <div className={path === '/dashboard' ? 'dashboard-shell dashboard-home-shell' : 'dashboard-shell'}>
    <aside className={menuOpen ? 'dashboard-sidebar is-open' : 'dashboard-sidebar'}>
      <a className="dashboard-wordmark" href="/dashboard">Tesla <span>Inc</span></a>
      <nav aria-label="Account navigation">{navItems.map(([label, href, icon]) => <a className={path === href ? 'active' : ''} href={href} key={label} onClick={() => setMenuOpen(false)}><DashboardIcon name={icon} />{label}</a>)}</nav>
      <button className="dashboard-logout" type="button" onClick={logout}><DashboardIcon name="logout" />Logout</button>
    </aside>
    {menuOpen && <button className="dashboard-sidebar-backdrop" type="button" aria-label="Close account navigation" onClick={() => setMenuOpen(false)} />}
    <div className="dashboard-main-wrap">
      <header className="dashboard-topbar"><button className="dashboard-menu" type="button" aria-label="Toggle account menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg></button><div className="dashboard-mobile-brand">TESLA <span>INC</span></div><div className="dashboard-section-switcher desktop"><a className="active" href="/dashboard">Investment</a><a href="/shop">Shopping</a></div><div className="dashboard-topbar-actions"><div className="dashboard-notification-wrap"><button className="dashboard-notification-button" type="button" aria-label="Notifications" aria-expanded={notificationsOpen} onClick={() => setNotificationsOpen((open) => !open)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg></button>{notificationsOpen && <section className="dashboard-notification-popover"><div><strong>Notifications</strong><button type="button" onClick={() => setNotificationsOpen(false)}>Mark all read</button></div><p>No new notifications</p><footer><a href="/dashboard/notifications" onClick={() => setNotificationsOpen(false)}>View All</a><a href="/dashboard/notifications?tab=archive" onClick={() => setNotificationsOpen(false)}>Archive</a></footer></section>}</div><a className="dashboard-settings" href="/dashboard/settings" aria-label="Settings"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg></a><div className="dashboard-profile"><span className="dashboard-avatar">{`${profileName.firstName} ${profileName.lastName}`.trim().split(/\s+/).filter(Boolean).map((part) => part[0]).slice(0, 2).join('').toUpperCase() || 'U'}</span></div></div></header>
      <main className="dashboard-content"><DashboardSections path={path} view={dashboardView} user={user} onProfileUpdate={(updatedUser) => { setUser((current) => ({ ...current, ...updatedUser })); setProfileName((current) => ({ ...current, ...updatedUser })); }} /><footer className="dashboard-footer">Tesla Inc · Account dashboard</footer></main>
    </div>
    <nav className="dashboard-bottom-nav" aria-label="Quick navigation"><div className="dashboard-bottom-nav-inner">
      {[
        ['Home', '/dashboard', 'dashboard'],
        ['Deposit', '/dashboard/deposit', 'deposit'],
        ['Plans', '/dashboard/plans', 'bolt'],
        ['Profile', '/dashboard/settings', 'profile'],
      ].map(([label, href, icon]) => <a className={path === href || (label === 'Profile' && path === '/dashboard/settings') ? 'active' : ''} href={href} key={label}><DashboardIcon name={icon} />{label}</a>)}
    </div></nav>
  </div>;
}

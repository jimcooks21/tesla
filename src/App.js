import { useEffect, useState } from 'react';
import InvestPage from './InvestPage';
import LoginPage from './LoginPage';
import SignUpPage from './SignUpPage';
import ForgotPasswordPage from './ForgotPasswordPage';
import ShopPage from './ShopPage';
import VerificationPage from './VerificationPage';
import CompanyPages from './CompanyPages';
import InvestmentPages from './InvestmentPages';
import LegalPages from './LegalPages';
import ProcessPages from './ProcessPages';
import DashboardPage from './DashboardPage';
import './App.css';

const languages = [
  'en', 'zh-CN', 'zh-TW', 'es', 'ar', 'fr', 'pt', 'ru', 'de', 'ja', 'ko', 'it',
  'hi', 'tr', 'nl', 'pl', 'sv', 'da', 'no', 'fi', 'cs', 'sk', 'hu', 'ro', 'bg',
  'hr', 'sr', 'uk', 'el', 'he', 'th', 'vi', 'id', 'ms', 'fa', 'ur', 'bn', 'sw',
  'af', 'tl', 'lt', 'lv', 'et', 'sl', 'ca', 'eu', 'gl', 'cy', 'is', 'mk', 'sq',
  'hy', 'ka', 'az', 'kk', 'uz', 'mn', 'my', 'km', 'lo', 'si', 'ne', 'am',
];

function LanguageWidget() {
  useEffect(() => {
    if (document.getElementById('gtranslate-script')) return undefined;

    window.gtranslateSettings = {
      default_language: 'en',
      native_language_names: true,
      detect_browser_language: true,
      languages,
      wrapper_selector: '.gtranslate_wrapper',
      flag_size: 24,
      switcher_horizontal_position: 'left',
      switcher_vertical_position: 'bottom',
      switcher_bottom_offset: 90,
    };

    if (!document.getElementById('gtranslate-style')) {
      const style = document.createElement('style');
      style.id = 'gtranslate-style';
      style.textContent = '.gt_float_switcher { bottom: 90px !important; }';
      document.head.appendChild(style);
    }

    const script = document.createElement('script');
    script.id = 'gtranslate-script';
    script.src = 'https://cdn.gtranslate.net/widgets/latest/float.js';
    script.defer = true;
    document.body.appendChild(script);
    return undefined;
  }, []);

  return <div className="gtranslate_wrapper" />;
}

const traders = [
  'Jeffrey Lowery', 'Maya Thompson', 'Daniel Flores', 'Avery Brooks',
  'Jordan Lee', 'Sofia Bennett', 'Ethan Wilson', 'Olivia Martin',
];
const countries = ['Peru', 'United States', 'Canada', 'Australia', 'Germany', 'Japan', 'Brazil', 'Spain'];
const tradeActions = ['traded', 'withdrew', 'profited'];

function TradeFloater() {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let fadeTimer;
    let removeTimer;
    let nextTimer;
    const createNotification = (showExample = false) => {
      const notification = showExample
        ? { id: Date.now() + Math.random(), name: 'Jeffrey Lowery', country: 'Peru', action: 'traded', amount: 491801 }
        : {
          id: Date.now() + Math.random(),
          name: traders[Math.floor(Math.random() * traders.length)],
          country: countries[Math.floor(Math.random() * countries.length)],
          action: tradeActions[Math.floor(Math.random() * tradeActions.length)],
          amount: Math.floor(Math.random() * 922454) + 649,
        };

      setToast({ notification, leaving: false });
      fadeTimer = setTimeout(() => {
        setToast((current) => current?.notification.id === notification.id ? { ...current, leaving: true } : current);
      }, 4600);
      removeTimer = setTimeout(() => {
        setToast((current) => current?.notification.id === notification.id ? null : current);
      }, 5000);
    };

    createNotification(true);
    const scheduleNext = () => {
      nextTimer = setTimeout(() => {
        createNotification();
        scheduleNext();
      }, 10000 + Math.random() * 10000);
    };
    scheduleNext();

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
      clearTimeout(nextTimer);
    };
  }, []);

  const dismiss = (id) => {
    setToast((current) => current?.notification.id === id ? { ...current, leaving: true } : current);
    setTimeout(() => setToast((current) => current?.notification.id === id ? null : current), 400);
  };

  return (
    <div className="trade-floater" aria-live="polite" aria-label="Recent activity">
      {toast && (() => {
        const { notification, leaving } = toast;
        const actionClass = notification.action === 'traded' ? 'trade-cyan' : notification.action === 'withdrew' ? 'trade-red' : 'trade-green';
        return (
          <article className={leaving ? 'trade-notification is-leaving' : 'trade-notification'} key={notification.id}>
            <button
              className="trade-dismiss"
              type="button"
              title="Dismiss"
              aria-label="Dismiss notification"
              onClick={() => dismiss(notification.id)}
            >×</button>
            <div className="trade-icon-wrap">
              <svg className={`trade-icon ${actionClass}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {notification.action === 'traded' && <><path d="M16 7h6v6" /><path d="m22 7-8.5 8.5-5-5L2 17" /></>}
                {notification.action === 'withdrew' && <><path d="M17 7 7 17" /><path d="M17 17H7V7" /></>}
                {notification.action === 'profited' && <><rect x="2" y="5" width="20" height="15" rx="2" /><path d="M2 10h20M16 15h2" /></>}
              </svg>
            </div>
            <div className="trade-copy">
              <p className="trade-person"><strong>{notification.name}</strong><span> from </span><span className="trade-country">{notification.country}</span></p>
              <p className="trade-action">just <strong className={actionClass}>{notification.action}</strong></p>
              <p className="trade-amount">${notification.amount.toLocaleString('en-US')}</p>
            </div>
          </article>
        );
      })()}
    </div>
  );
}

function Panel({ type, hovered, setHovered }) {
  const invest = type === 'invest';
  const title = invest ? 'Invest' : 'Shop';
  const subtitle = invest ? 'Space City Fund · Tunnel Network · AI Plans' : 'Explore and Purchase Tesla Vehicles';
  const buttonText = invest ? 'Start Investing' : 'Browse Vehicles';

  return (
    <section
      className={`landing-panel ${invest ? 'invest-panel' : 'shop-panel'}${hovered && hovered !== type ? ' is-dimmed' : ''}`}
      onMouseEnter={() => setHovered(type)}
      onMouseLeave={() => setHovered(null)}
      aria-labelledby={`${type}-title`}
    >
      <div className="panel-image" />
      <div className="panel-shade" />
      <div className="panel-vignette" />
      <div className={`panel-content ${invest ? 'invest-content' : 'shop-content'}`}>
        <h2 className={`panel-title ${invest ? 'invest-title' : 'shop-title'}`} id={`${type}-title`}>{title}</h2>
        <p className="panel-subtitle">{subtitle}</p>
        <a className="panel-button" href={invest ? '/invest' : '/shop'}>
          <span>{buttonText}</span><span className="button-arrow" aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}

function App() {
  const [hovered, setHovered] = useState(null);
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';

  if (currentPath === '/invest') {
    return <><InvestPage /><LanguageWidget /><TradeFloater /></>;
  }
  if (currentPath === '/invest/login') {
    return <><LoginPage /><LanguageWidget /><TradeFloater /></>;
  }
  if (currentPath === '/invest/signup') {
    return <><SignUpPage /><LanguageWidget /><TradeFloater /></>;
  }
  if (currentPath === '/invest/forgot-password') {
    return <><ForgotPasswordPage /><LanguageWidget /><TradeFloater /></>;
  }
  if (['/invest/verify-email', '/invest/verify', '/invest/verify-code'].includes(currentPath)) {
    return <><VerificationPage /><LanguageWidget /><TradeFloater /></>;
  }
  if (currentPath === '/shop') {
    return <><ShopPage /><LanguageWidget /></>;
  }
  if (currentPath === '/dashboard' || currentPath.startsWith('/dashboard/')) {
    return <DashboardPage path={currentPath} />;
  }
  if (['/about', '/careers', '/press', '/contact'].includes(currentPath)) {
    return <><CompanyPages path={currentPath} /><LanguageWidget /><TradeFloater /></>;
  }
  if (['/markets', '/ai-plans'].includes(currentPath)) {
    return <><InvestmentPages path={currentPath} /><LanguageWidget /><TradeFloater /></>;
  }
  if (['/terms', '/privacy', '/compliance'].includes(currentPath)) {
    return <><LegalPages path={currentPath} /><LanguageWidget /><TradeFloater /></>;
  }
  if (['/how-it-works', '/projects'].includes(currentPath)) {
    return <><ProcessPages path={currentPath} /><LanguageWidget /><TradeFloater /></>;
  }

  return (
    <main className="landing-page">
      <svg className="wave-clip-defs" aria-hidden="true">
        <defs>
          <clipPath id="wave-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0,0 L 1,0 L 1,0.9 C 0.65,1.0 0.35,0.8 0,0.9 Z" />
          </clipPath>
        </defs>
      </svg>

      <Panel type="shop" hovered={hovered} setHovered={setHovered} />
      <div className="invest-clip">
        <Panel type="invest" hovered={hovered} setHovered={setHovered} />
      </div>
      <svg className="wave-stroke" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
        <path d="M 0,0.9 C 0.35,0.8 0.65,1.0 1,0.9" />
      </svg>

      <header className="brand-header">
        <h1 className="brand-lockup"><span className="brand-tesla">Tesla</span><span className="brand-inc">Inc</span></h1>
      </header>

      <div className="ambient-particles" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5, 6].map((particle) => (
          <i className={`particle particle-${particle}`} key={particle} />
        ))}
      </div>
      <LanguageWidget />
      <TradeFloater />
    </main>
  );
}

export default App;

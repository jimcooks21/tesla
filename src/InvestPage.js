import { useEffect, useState } from 'react';
import './InvestPage.css';

const slides = [
  { src: '/login_img/shop.avif', alt: 'Tesla' },
  { src: '/login_img/hero1.jpg', alt: 'SpaceX' },
  { src: '/login_img/hero2.jpg', alt: 'SpaceX' },
  { src: '/login_img/hero3.jpg', alt: 'Tesla' },
];

const assets = [
  { name: 'Tesla', exchange: 'NASDAQ:TSLA' },
  { name: 'Apple', exchange: 'NASDAQ:AAPL' },
  { name: 'NVIDIA', exchange: 'NASDAQ:NVDA' },
  { name: 'Microsoft', exchange: 'NASDAQ:MSFT' },
  { name: 'Amazon', exchange: 'NASDAQ:AMZN' },
  { name: 'Alphabet', exchange: 'NASDAQ:GOOGL' },
  { name: 'Bitcoin', exchange: 'CRYPTO:BTCUSD' },
];

const ventures = [
  ['SpaceX', 'PRIVATE', 'Reusable launch vehicles, Starlink satellite internet, and the first interplanetary transportation system.', true],
  ['The Boring Company', 'PRIVATE', 'High-speed underground transit networks eliminating urban traffic — operational in Las Vegas, expanding globally.', true],
  ['Tesla', 'TSLA', 'Electric vehicles, autonomous driving, energy storage, and solar — the vertically integrated clean energy company.', false],
  ['Neuralink', 'PRIVATE', 'Brain-computer interface technology restoring mobility and expanding human cognitive bandwidth.', false],
  ['xAI', 'PRIVATE', 'Advanced AI research company building Grok — a frontier large language model with real-time internet access.', false],
  ['X Corp', 'PRIVATE', 'The everything app — payments, social, video, and AI converging into a single consumer platform.', false],
];

const steps = [
  ['01', 'Create Your Account', ['Sign up in under 2 minutes', 'Complete identity verification (KYC)', 'Fund your account — deposit from $1,000']],
  ['02', 'Choose Your Investment', ['Browse SpaceX, Boring Company & more', 'Select a tier — Explorer, Pioneer, or Visionary', 'Or activate an AI trading plan']],
  ['03', 'Track & Earn', ['Monitor your stake in real time', 'Receive yield distributions to your account', 'Withdraw profits whenever you choose']],
];

const riskItems = [
  ['Volatility Control Engine', 'Dynamic position sizing and AI-adjusted exposure based on real-time market volatility metrics.'],
  ['Automated Drawdown Protocols', 'Layered stop-loss frameworks and capital throttling systems designed to limit downside exposure.'],
  ['Multi-Sector Allocation', 'Capital is distributed across innovation-driven equities including companies such as Tesla and NVIDIA to reduce concentration risk.'],
  ['Real-Time Recalibration', 'AI systems continuously monitor performance, recalibrating exposure during shifts in macro and sector conditions.'],
];

const reviews = [
  ['Jonathan P.', 'London, UK', 'JP', 'Exceeded every expectation', 'I was skeptical of AI-managed portfolios, but the returns from the Quantum Accelerator plan have been extraordinary. Transparent reporting, zero friction withdrawals. This is the future of capital deployment.', 'Quantum Accelerator'],
  ['Sarah M.', 'New York, USA', 'SM', 'Professional-grade infrastructure', 'The SpaceX Space City project investment was exactly what my portfolio needed — real asset exposure to the next frontier. The platform feels like it was built for institutional investors, yet it’s accessible to everyone.', 'Space City Fund'],
  ['Takeshi R.', 'Tokyo, Japan', 'TR', 'Consistent returns, zero stress', 'Four months in and my portfolio is up significantly. The AI rebalancing during the last market correction saved me from what would have been serious drawdown. Genuinely impressive risk management.', 'Neural Apex'],
  ['Elena V.', 'Zurich, Switzerland', 'EV', 'Finally, a platform I trust', 'After years of mediocre funds and opaque fee structures, this platform feels like a breath of fresh air. Real-time dashboards, clear reporting, and the returns speak for themselves.', 'Quantum Accelerator'],
  ['Marcus D.', 'Dubai, UAE', 'MD', 'The Boring Company project is brilliant', 'Invested in the Vegas Loop expansion and already seeing solid trajectory. The milestone tracking is incredibly detailed — you always know exactly where your capital is deployed and what progress looks like.', 'Vegas Loop Fund'],
  ['Amara O.', 'Cape Town, South Africa', 'AO', 'World-class from Africa', 'Access to Tesla and SpaceX investment opportunities from anywhere in the world. TheJ onboarding was seamless, KYC was approved within hours, and my first returns arrived exactly on schedule.', 'Core Momentum'],
];

function TradingViewTape() {
  const settings = {
    symbols: assets.map(({ name, exchange }) => ({ proName: exchange, title: name })),
    showSymbolLogo: true,
    isTransparent: true,
    displayMode: 'adaptive',
    colorTheme: 'dark',
    width: '100%',
    height: 80,
    locale: 'en',
  };
  const src = `https://www.tradingview-widget.com/embed-widget/ticker-tape/?locale=en#${encodeURIComponent(JSON.stringify(settings))}`;

  return <iframe className="tradingview-frame" src={src} title="Live market ticker" loading="eager" scrolling="no" frameBorder="0" />;
}

function InvestPage() {
  const [slide, setSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);

  useEffect(() => {
    document.title = 'Musk Capital Inc — Invest in the Future | Tesla Central';
    const timer = window.setInterval(() => setSlide((current) => (current + 1) % slides.length), 6000);
    const updateHeader = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setHeaderScrolled(maxScroll > 0 && window.scrollY / maxScroll >= 0.05);
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    window.addEventListener('resize', updateHeader);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('scroll', updateHeader);
      window.removeEventListener('resize', updateHeader);
    };
  }, []);

  const goToOpportunities = () => document.getElementById('markets')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <main className="invest-site">
      <header className={`invest-header${headerScrolled ? ' is-scrolled' : ''}`}>
        <a className="invest-wordmark" href="/invest">Tesla <span>Inc</span></a>
        <nav className={menuOpen ? 'invest-nav is-open' : 'invest-nav'} aria-label="Invest navigation">
          <a href="/how-it-works" onClick={() => setMenuOpen(false)}>How It Works</a>
          <a href="/ai-plans" onClick={() => setMenuOpen(false)}>AI Plans</a>
          <a href="/markets" onClick={() => setMenuOpen(false)}>Markets</a>
          <a className="mobile-auth-link" href="/invest/login">Login</a>
          <a className="mobile-auth-link" href="/invest/signup">Get Started</a>
        </nav>
        <div className="invest-auth"><a href="/invest/login">Login</a><a className="get-started" href="/invest/signup">Get Started</a></div>
        <button className="invest-menu-toggle" type="button" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /><span /></button>
      </header>
      <section className="invest-hero">
        <div className="invest-hero-stage">
        <div className="invest-hero-images" aria-hidden="true">
          {slides.map((item, index) => <div className={`invest-hero-image pan-${index % 2 === 0 ? 'left' : 'right'}${index === slide ? ' active' : ''}`} key={item.src}><img src={item.src} alt={item.alt} draggable="false" /></div>)}
          <div className="invest-hero-shade" />
          <div className="invest-hero-vignette" />
          <div className="invest-hero-grid" />
        </div>
        <div className="invest-hero-copy">
          <span className="invest-eyebrow"><i /> Private Market Access — From $1,000</span>
          <h1>Own a Stake in<br /><em>Tomorrow’s World</em></h1>
          <p>Direct investment access to SpaceX Space City, The Boring Company Tunnel Network, and AI-powered capital programs — the infrastructure of the next century, open to everyone.</p>
          <div className="hero-ticker-wrap"><TradingViewTape /></div>
          <div className="invest-hero-actions">
            <button type="button" className="invest-primary" onClick={goToOpportunities}>View Opportunities <span>→</span></button>
            <a className="invest-secondary" href="/invest/signup">Create Account</a>
          </div>
        </div>
        <div className="invest-slide-dots" aria-label="Hero slides">
          {slides.map((item, index) => <button key={item.alt + index} type="button" className={index === slide ? 'active' : ''} onClick={() => setSlide(index)} aria-label={`Show ${item.alt}`} />)}
        </div>
        </div>
      </section>

      <section className="steps-section" id="how-it-works">
        <div className="steps-transition" />
        <div className="invest-container">
          <span className="section-kicker">Intelligent System Design</span>
          <h2>Three Steps.<br /><span>Real Ownership.</span></h2>
          <div className="steps-grid">
            {steps.map(([number, title, points]) => <article className="step-card" key={number}><span className="step-number">{number}</span><i /><h3>{title}</h3><ul>{points.map((point) => <li key={point}>{point}</li>)}</ul></article>)}
          </div>
        </div>
      </section>

      <section className="opportunity-section" id="markets">
        <div className="invest-container">
          <span className="section-kicker">Strategic Exposure</span>
          <h2>The Musk<br /><span>Ecosystem</span></h2>
          <p className="opportunity-intro">Every company in this portfolio is building critical infrastructure for civilisation’s next chapter — aerospace, clean energy, AI, neural interfaces, and underground transit. SpaceX and The Boring Company are open for investment now.</p>
          <div className="venture-grid">
            {ventures.map(([name, ticker, text, isOpen]) => <article className={`venture-card${isOpen ? ' is-open' : ''}`} key={name}>{isOpen && <span className="venture-status"><i /> Open for Investment</span>}<div className="venture-title"><h3>{name}</h3><span>{ticker}</span></div><p>{text}</p>{isOpen && <a href="/projects">Explore opportunity <span>→</span></a>}</article>)}
          </div>
        </div>
      </section>

      <section className="plans-section" id="plans">
        <div className="invest-container">
          <span className="section-kicker">AI Capital Programs</span>
          <h2>Structured Strategies<br /><span>For Different Capital Tiers</span></h2>
          <p>AI-powered systematic trading strategies designed around capital scale, risk tolerance, and execution depth.</p>
        </div>
      </section>

      <section className="risk-section" id="risk">
        <div className="steps-transition" />
        <div className="invest-container">
          <span className="section-kicker">Risk Architecture</span>
          <h2>Capital Preservation<br /><span>Is Systemic</span></h2>
          <p className="risk-intro">AI-driven risk management frameworks designed to protect capital across market cycles.</p>
          <div className="risk-grid">{riskItems.map(([title, description], index) => <article className="risk-card" key={title}><span>0{index + 1}</span><h3>{title}</h3><i /><p>{description}</p></article>)}</div>
        </div>
      </section>

      <section className="reviews-section">
        <div className="invest-container">
          <div className="reviews-heading"><span className="section-kicker">Investor Testimonials</span><h2>Trusted By Investors<br /><span>Worldwide</span></h2><p>Real feedback from investors who have deployed capital through our platform.</p></div>
          <div className="review-stats">{[['110,100+', 'Active Investors'], ['$1.8B+', 'Capital Deployed'], ['4.9/5', 'Avg. Satisfaction'], ['68+', 'Countries']].map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
          <div className="review-grid">{reviews.map(([name, location, avatar, title, body, plan]) => <article className="review-card" key={name}><span className="review-quote">“</span><div className="review-stars">★★★★★</div><h3>“{title}”</h3><p>{body}</p><div className="review-author"><span className="review-avatar">{avatar}</span><span><b>{name}</b><small>{location}</small></span><em>{plan}</em></div></article>)}</div>
        </div>
      </section>

      <section className="deploy-section" id="deploy">
        <div className="deploy-transition" />
        <div className="invest-container">
          <span className="section-kicker">Limited Spots Available Now</span>
          <h2>Secure Your Position<br /><span>Before It Closes</span></h2>
          <p>SpaceX Space City and The Boring Company Tunnel Network are both open for investment. Spots across all tiers are limited — once filled, the round closes regardless of the deadline.</p>
          <div><a href="/projects">View Open Projects</a><a href="/invest/signup">Create Free Account</a></div>
        </div>
      </section>

      <footer className="invest-footer">
        <div className="footer-brand"><a className="invest-wordmark" href="/invest">Tesla <span>Inc</span></a><p>AI-powered capital deployment across innovation-driven markets.</p></div>
        <div><h3>Platform</h3><a href="/invest">Invest</a><a href="/how-it-works">How It Works</a><a href="/markets">Markets</a><a href="/ai-plans">AI Plans</a><a href="/projects">Projects</a></div>
        <div><h3>Company</h3><a href="/about">About Us</a><a href="/careers">Careers</a><a href="/press">Press</a><a href="/contact">Contact</a></div>
        <div><h3>Legal</h3><a href="/terms">Terms of Service</a><a href="/privacy">Privacy Policy</a><a href="/compliance">Compliance</a></div>
      </footer>
    </main>
  );
}

export default InvestPage;

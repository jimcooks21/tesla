import { useState } from 'react';
import './LoginPage.css';
import './CompanyPages.css';

const journey = [
  ['01', 'Foundation', 'Tesla Inc was founded with a single conviction: private equity in transformational technology should not be exclusive to institutions. The platform concept was developed.'],
  ['02', 'Platform Build', 'Full-stack development of the investment platform, AI trading infrastructure, and compliance framework. KYC integration, secure fund accounts, and the investor dashboard were built from scratch.'],
  ['03', 'First Projects Live', 'The SpaceX Space City Fund and The Boring Company Tunnel Project launched as the first live investment opportunities. Hundreds of early investors gained their first private equity exposure.'],
  ['04', 'AI Plans Launch', 'The AI Capital Programs division launched systematic trading strategies across multiple capital tiers. The shop division went live with Tesla vehicle and energy product orders.'],
  ['05', 'Scale & Expansion', 'Platform expanded to serve investors across 50+ countries. Membership tiers introduced. Neuralink, xAI, and DOGE investment vehicles added to the pipeline.'],
  ['06', 'Today', 'A fully integrated private equity, AI trading, and commerce platform. Multiple live projects, active AI plans, and a growing global investor community.'],
];
const beliefs = [
  ['Transparency First', 'Every project shows its funding progress, investor count, yield structure, and risk level in full. No hidden fees, no opaque strategies.'],
  ['Investor Protection', 'KYC verification, segregated fund accounts, and systematic risk controls exist for one reason: to protect your capital before anything else.'],
  ['Access for All', 'Pre-IPO private equity has historically been reserved for institutions and ultra-high-net-worth individuals. We believe that barrier should not exist.'],
  ['Technology-Led', 'From algorithmic trading to AI risk management to real-time portfolio dashboards, every layer of this platform is built on technology — not guesswork.'],
  ['Long-Term Alignment', 'We succeed only when our investors succeed. Our fee structure, risk architecture, and investment curation all reflect that singular alignment.'],
  ['Global Perspective', 'Innovation is borderless. We serve investors across 50+ countries, accepting multi-currency deposits and offering globally relevant investment opportunities.'],
];
const team = [
  ['MC', 'Marcus Chen', 'Chief Executive Officer', 'Former VP at Bridgewater Associates with 15 years in alternative investments and private equity structuring.'],
  ['SR', 'Sofia Reyes', 'Chief Investment Officer', 'Ex-Goldman Sachs technology equity analyst. Specialist in pre-IPO valuation and venture-stage private markets.'],
  ['JK', 'James Kowalski', 'Chief Technology Officer', 'Built algorithmic trading infrastructure at Two Sigma. Architect of the AI Capital Programs execution engine.'],
  ['AL', 'Amara Levi', 'Head of Compliance', '15 years in financial regulation across the SEC and private sector. Leads our KYC, AML, and investor protection frameworks.'],
  ['DT', 'Daniel Tran', 'Head of Product', 'Previously built investor platforms at Robinhood and AngelList. Obsessed with making complex finance simple.'],
  ['PW', 'Priya Williams', 'Head of Investor Relations', 'Former IR director at a $2B family office. Leads our investor communications, onboarding, and support operations.'],
];
const careersValues = [
  ['Ownership', 'We expect every team member to own their domain fully — no hand-holding, no bureaucracy.'],
  ['Speed', 'We move fast by default. Iteration beats perfection. Shipping beats waiting.'],
  ['Investor First', 'Every decision is measured against one question: does this make the investor experience better?'],
  ['Integrity', 'We operate in financial markets. Honesty and compliance are non-negotiable at every level.'],
];
const benefits = [
  ['Fully Remote', 'Work from anywhere in the world. We are timezone-flexible and async-first.'],
  ['Equity Participation', 'Every team member receives equity. We build together and share the upside together.'],
  ['Top-of-Market Comp', 'Competitive base salaries benchmarked against tier-1 fintech and technology companies.'],
  ['Health & Wellbeing', 'Comprehensive health coverage for you and your dependants, plus a personal wellness allowance.'],
  ['Learning Budget', '$3,000 per year for courses, conferences, certifications, and professional development.'],
  ['Mission-Driven Work', 'Work on a platform that genuinely widens access to life-changing investment opportunities.'],
];
const coverage = [
  ['Bloomberg', 'Coverage', 'Musk Capital Inc Is Giving Retail Investors Access to SpaceX Before the IPO', 'The fintech platform is bridging the gap between institutional private equity and everyday investors, with structured vehicles starting at $1,000.'],
  ['CNBC', 'Full article on request', 'AI-Managed Trading Meets Private Equity in New Platform', 'Musk Capital Inc has launched an algorithmic trading layer alongside its private equity business, allowing investors to deploy capital across both strategies.'],
  ['TechCrunch', 'Spotlight', 'The Platform Democratising Pre-IPO Investing in Musk’s Companies', 'Unlike token-based investment products, Musk Capital Inc offers structured stake vehicles that mirror institutional deal terms at retail-accessible minimums.'],
  ['The Wall Street Journal', 'Mention', 'Private Equity Goes Retail: Platforms Targeting the $1K Investor', 'A new wave of fintech companies is structuring access to pre-IPO equity at entry points that were once unthinkable for non-institutional capital.'],
  ['Wired', 'Feature', 'Why Thousands of Investors Are Betting on SpaceX Without Buying Stock', 'Structured investment vehicles, once reserved for family offices and sovereign wealth funds, are reaching a new class of retail participants.'],
  ['CoinDesk', 'Coverage', 'Musk Capital Inc Adds Crypto Deposit Rails for Global Investors', 'The platform now accepts Bitcoin, Ethereum, and USDT for investor deposits, significantly expanding access for participants in non-dollar markets.'],
];
const releases = [
  'Musk Capital Inc Surpasses $50M in Investor Deposits Across Active Projects',
  'Platform Launches Tiered Membership Program with Priority Allocation Benefits',
  'AI Capital Programs Division Reports 94% of Plans Completing Positive Yield Cycles',
  'Musk Capital Inc Expands to 50+ Countries, Adds EUR and GBP Deposit Support',
  'The Boring Company Tunnel Project Fund Opens for Retail Investment',
  'SpaceX Space City Infrastructure Fund Fully Subscribes Explorer and Pioneer Tiers',
];
const contacts = [
  ['Investor Support', 'For account, deposit, withdrawal, KYC, or platform questions.', 'support@tesla-inc.pro', 'Response within 24 hours'],
  ['General Enquiries', 'Partnerships, business development, and general information.', 'info@tesla-inc.pro', 'Response within 48 hours'],
  ['Compliance & Legal', 'Regulatory queries, legal notices, and compliance matters.', 'compliance@tesla-inc.pro', 'Response within 2 business days'],
  ['Press & Media', 'Interview requests, press kit, editorial access.', 'press@tesla-inc.pro', 'Response within 4 business hours'],
];
const faq = [
  ['How do I reset my password?', '/invest/forgot-password'],
  ['How do I complete KYC verification?', '/how-it-works'],
  ['What deposit methods are accepted?', '/how-it-works'],
  ['How do AI Plans work?', '/ai-plans'],
  ['What projects are open for investment?', '/projects'],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="login-header"><div className="login-header-inner">
    <a className="login-wordmark" href="/invest">Tesla <span>Inc</span></a>
    <nav className={open ? 'login-nav is-open' : 'login-nav'} aria-label="Main navigation">
      <a href="/how-it-works" onClick={() => setOpen(false)}>How It Works</a><a href="/ai-plans" onClick={() => setOpen(false)}>AI Plans</a><a href="/markets" onClick={() => setOpen(false)}>Markets</a><a className="login-mobile-link" href="/invest/login">Login</a><a className="login-mobile-link" href="/invest/signup">Get Started</a>
    </nav>
    <div className="login-header-actions"><a href="/invest/login">Login</a><a className="login-get-started" href="/invest/signup">Get Started</a></div>
    <button className="login-menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /><span /></button>
  </div></header>;
}

export function SiteFooter() {
  return <footer className="login-footer"><div className="login-footer-inner">
    <div className="login-footer-brand"><a className="login-wordmark" href="/invest">Tesla <span>Inc</span></a><p>AI-powered capital deployment across innovation-driven markets.</p></div>
    <div><h2>Platform</h2><a href="/how-it-works">How It Works</a><a href="/markets">Markets</a><a href="/ai-plans">AI Plans</a><a href="/projects">Projects</a></div>
    <div><h2>Company</h2><a href="/about">About Us</a><a href="/careers">Careers</a><a href="/press">Press</a><a href="/contact">Contact</a></div>
    <div><h2>Legal</h2><a href="/terms">Terms of Service</a><a href="/privacy">Privacy Policy</a><a href="/compliance">Compliance</a></div>
  </div></footer>;
}

function Hero({ kicker, title, children }) {
  return <section className="company-hero"><div className="company-hero-inner"><span className="company-kicker">{kicker}</span><h1>{title}</h1><p>{children}</p></div></section>;
}
function SectionHeading({ kicker, title, children, centered = false }) {
  return <div className={centered ? 'company-section-heading is-centered' : 'company-section-heading'}><span className="company-kicker">{kicker}</span><h2>{title}</h2>{children && <p>{children}</p>}</div>;
}
export function Icon({ name, className = '' }) {
  const paths = {
    rocket: <><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" /><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09" /><path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z" /><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05" /></>,
    chart: <><path d="M3 3v16a2 2 0 0 0 2 2h16" /><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" /></>,
    dollar: <><line x1="12" x2="12" y1="2" y2="22" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><path d="M16 3.128a4 4 0 0 1 0 7.744" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><circle cx="9" cy="7" r="4" /></>,
    bot: <><path d="M12 8V4H8" /><rect width="16" height="12" x="4" y="8" rx="2" /><path d="M2 14h2M20 14h2M15 13v2M9 13v2" /></>,
    trend: <><path d="M16 7h6v6" /><path d="m22 7-8.5 8.5-5-5L2 17" /></>,
    building: <><path d="M10 12h4M10 8h4M14 21v-3a2 2 0 0 0-4 0v3" /><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" /><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" /></>,
    bag: <><path d="M16 10a4 4 0 0 1-8 0M3.1 6h17.8" /><path d="M3.4 5.5A2 2 0 0 0 3 6.7V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.7a2 2 0 0 0-.4-1.2l-2-2.7A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" /></>,
    lock: <><rect width="18" height="11" x="3" y="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></>,
    award: <><path d="m15.5 12.9 1.5 8.5a.5.5 0 0 1-.8.5l-3.6-2.7a1 1 0 0 0-1.2 0l-3.6 2.7a.5.5 0 0 1-.8-.5l1.5-8.5" /><circle cx="12" cy="8" r="6" /></>,
    eye: <><path d="M2.1 12.3a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.8 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.8 0" /><circle cx="12" cy="12" r="3" /></>,
    shield: <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />,
    target: <><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></>,
    zap: <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />,
    heart: <path d="M2 9.5a5.5 5.5 0 0 1 9.59-3.68.56.56 0 0 0 .82 0A5.5 5.5 0 0 1 22 9.5c0 2.3-1.5 4-3 5.5l-5.5 5.31a2 2 0 0 1-3 .02L5 15c-1.5-1.5-3-3.2-3-5.5" />,
    globe: <><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" /></>,
    wallet: <><path d="M20 8V5a2 2 0 0 0-2-2H5a3 3 0 0 0 0 6h15v10a2 2 0 0 1-2 2H5a3 3 0 0 1-3-3V6" /><path d="M16 14h.01" /></>,
    check: <><circle cx="12" cy="12" r="10" /><path d="m8 12 2.5 2.5L16 9" /></>,
    file: <><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z" /><path d="M14 2v6h6M8 13h8M8 17h8" /></>,
    user: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="m16 11 2 2 4-4" /></>,
    warning: <><path d="m10.3 3.9-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3.1l-8-14a2 2 0 0 0-3.4 0Z" /><path d="M12 9v4M12 17h.01" /></>,
    download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5M12 15V3" /></>,
    chevron: <path d="m6 9 6 6 6-6" />,
    arrow: <><path d="M12 5v14" /><path d="m19 12-7 7-7-7" /></>,
  };
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
function StatStrip({ items }) {
  return <div className="company-stat-strip">{items.map(([value, label, icon]) => <div key={label}>{icon && <Icon name={icon} className="company-stat-icon" />}<strong>{value}</strong><span>{label}</span></div>)}</div>;
}

function AboutPage() {
  return <>
    <Hero kicker="Our Company" title="About Tesla Capital Inc">We are an AI-powered private equity and trading platform built on a single conviction: the most consequential investment opportunities of the 21st century should not be reserved for institutions.</Hero>
    <StatStrip items={[["—", 'Portfolio Projects','rocket'], ['—', 'Open to Invest','chart'], ['—', 'Total Raised','dollar'], ['—', 'Active Investors','users'], ['0', 'AI Plans','bot'], ['4', 'Membership Tiers','trend']]} />
    <section className="company-section company-split"><div><SectionHeading kicker="Our Mission" title="Democratising Private Markets" /><p>For decades, pre-IPO equity in world-changing companies was gated behind accreditation requirements, minimum investments of $250,000+, and institutional intermediaries who captured most of the upside.</p><p>Tesla Inc exists to dismantle that structure. Through structured investment vehicles, tiered entry points from $1,000, and an AI-powered trading layer, we give every qualified investor access to the same opportunity set that institutions have always enjoyed.</p><p>Our mission is not charity — it is market efficiency. The most transformational companies deserve the broadest possible investor base, and investors deserve access to the most transformational companies.</p></div><div className="company-feature-panel"><span className="company-feature-number">01</span><h3>Access changes everything.</h3><p>Capital should be able to move toward ambitious ideas, wherever the investor lives.</p><span className="company-feature-line" /></div></section>
    <section className="company-section company-world"><div className="company-world-copy"><SectionHeading kicker="Our Vision" title="A World Where Everyone Invests" /><p>We envision a future where retail investors hold meaningful positions in the infrastructure of civilisation: the rockets that reach orbit, the tunnels that move cities, the AI systems that define the next century.</p><p>That future is not a distant ambition — it is what Tesla Inc is building right now, one verified investor and one funded project at a time.</p></div><StatStrip items={ [['50+', 'Countries Served'], ['$1K', 'Minimum Entry'], ['24/7', 'AI Operations'], ['100%', 'Segregated Funds']] } /></section>
    <section className="company-section"><SectionHeading kicker="What We Do" title="Three Products. One Platform." centered /><div className="company-card-grid three">{[
      ['building', 'Private Equity Access', 'We structure investment vehicles that give retail and accredited investors direct stake exposure in pre-IPO companies operating at the frontier of technology — SpaceX, Neuralink, xAI, The Boring Company, and more.'],
      ['bot', 'AI Capital Programs', 'Our proprietary algorithmic trading strategies deploy capital across innovation-driven equities using systematic, risk-managed frameworks. Investors activate a plan, fund it, and the AI works continuously.'],
      ['bag', 'Premium Product Shop', 'A curated marketplace for Tesla vehicles, Powerwall home energy systems, and solar products — allowing our community to buy directly into the hardware that powers the energy transition.'],
    ].map(([icon,title,text])=><article className="company-card" key={title}><span className="company-icon-box"><Icon name={icon}/></span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section className="company-section company-muted"><SectionHeading kicker="Milestones" title="Our Journey" centered /><div className="company-timeline">{journey.map(([number,title,text])=><article className="timeline-card" key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></section>
    <section className="company-section"><SectionHeading kicker="Our Difference" title="What Sets Us Apart" centered /><div className="company-card-grid two">{[
      ['lock', 'Real Private Equity — Not Tokens', 'Our investment vehicles provide structured stake exposure in the actual companies, not synthetic derivatives or tokenised representations.'],
      ['bot', 'Proprietary AI Infrastructure', 'The AI Capital Programs are built on systems developed in-house — not third-party managed funds or copy-trading platforms.'],
      ['award', 'Curated Portfolio', 'We don’t list every startup seeking capital. Every company in our portfolio is hand-selected based on defensible moat, leadership quality, and civilisational relevance.'],
      ['users', 'Community of Investors', 'Our investor base spans 50+ countries. Membership tiers provide elevated access, exclusive deals, and priority allocation for loyal long-term participants.'],
    ].map(([icon,title,text])=><article className="company-card compact" key={title}><span className="company-icon-box"><Icon name={icon}/></span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section className="company-section company-muted"><SectionHeading kicker="Our Principles" title="What We Believe In" centered /><div className="company-card-grid three">{beliefs.map(([title,text],i)=>{const icons=['eye','shield','target','zap','heart','globe'];return <article className="company-card compact" key={title}><span className="company-icon-box"><Icon name={icons[i]}/></span><h3>{title}</h3><p>{text}</p></article>;})}</div></section>
    <section className="company-section"><SectionHeading kicker="Leadership" title="The Team Behind the Platform" centered /><div className="company-card-grid three">{team.map(([initials,name,role,text])=><article className="team-card" key={name}><span className="team-avatar">{initials}</span><h3>{name}</h3><span className="team-role">{role}</span><p>{text}</p></article>)}</div></section>
    <section className="company-cta"><span className="company-kicker">Join the Community</span><h2>Be Part of What We’re Building</h2><p>Create a free account in minutes and gain access to private equity investments in the companies defining the next century.</p><a className="company-button" href="/invest/signup">Create Your Account <span>→</span></a></section>
  </>;
}

function CareersPage() {
  return <>
    <Hero kicker="Careers" title="Join the Team Behind the Platform">Tesla Inc is a global team of engineers, analysts, compliance specialists, and operators building the platform that gives everyone access to private equity in the world’s most consequential companies.</Hero>
    <section className="company-section"><SectionHeading kicker="How We Work" title="Our Principles" centered /><div className="company-card-grid two">{careersValues.map(([title,text],i)=><article className="company-card" key={title}><span className="company-card-number">0{i+1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section className="company-section company-muted"><SectionHeading kicker="Opportunities" title="Current Openings" centered /><article className="openings-card"><span className="openings-mark">—</span><div><h3>No Openings at This Time</h3><p>We are not actively hiring at the moment. Check back here for future opportunities, or send a speculative application and we’ll keep your details on file.</p></div><a className="company-outline-button" href="/contact?subject=careers">Send Speculative Application <span>↗</span></a></article></section>
    <section className="company-section"><SectionHeading kicker="Benefits" title="What You Get" centered /><div className="company-card-grid three">{benefits.map(([title,text],i)=><article className="company-card compact" key={title}><span className="company-card-number">0{i+1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
  </>;
}

function PressPage() {
  return <>
    <Hero kicker="Press & Media" title="Press & Media Centre">Resources, coverage, and contact information for journalists and media professionals covering Musk Capital Inc.</Hero>
    <StatStrip items={ [['50+', 'Media Mentions'], ['6', 'Tier-1 Outlets'], ['2021', 'Founded'], ['Global', 'Coverage']] } />
    <section className="company-section"><SectionHeading kicker="In the News" title="Media Coverage" centered /><div className="company-card-grid two press-grid">{coverage.map(([outlet,type,title,text])=><article className="press-card" key={title}><div className="press-card-meta"><span>{outlet}</span><i>{type}</i></div><h3>{title}</h3><p>{text}</p><a href="mailto:press@tesla-inc.pro?subject=Press%20article%20request">Full article on request <span>↗</span></a></article>)}</div></section>
    <section className="company-section company-muted"><SectionHeading kicker="Company News" title="Press Releases" centered /><div className="release-list">{releases.map((release,i)=><article key={release}><span>0{i+1}</span><h3>{release}</h3><a href="mailto:press@tesla-inc.pro?subject=Press%20release%20request" aria-label={'Request ' + release}>↗</a></article>)}</div></section>
    <section className="company-section"><SectionHeading kicker="Downloads" title="Press Kit" centered /><div className="press-kit-grid">{[['01','Executive Headshots','8.1 MB'],['02','Platform Screenshots','12.3 MB'],['03','Company Fact Sheet (PDF)','340 KB'],['04','Boilerplate & Key Stats','48 KB']].map(([num,title,size])=><div className="press-kit-item" key={title}><span>{num}</span><div><h3>{title}</h3><p>{size}</p></div><a href="mailto:press@tesla-inc.pro?subject=Press%20kit%20request" aria-label={'Request ' + title}>↗</a></div>)}</div><p className="press-kit-note">Request full press kit by contacting our communications team.</p></section>
    <section className="company-cta"><span className="company-kicker">Media Enquiries</span><h2>Contact the Press Team</h2><p>For interview requests, fact-checking, or editorial access, reach our communications team directly.</p><a className="company-email" href="mailto:press@tesla-inc.pro">press@tesla-inc.pro</a><p className="company-response">We aim to respond to all media enquiries within 4 business hours.</p></section>
  </>;
}

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [subject, setSubject] = useState(new URLSearchParams(window.location.search).get('subject') || '');
  return <>
    <Hero kicker="Get in Touch" title="Contact Us">Reach the right team directly, or send us a message and we’ll route your enquiry for you.</Hero>
    <section className="company-section contact-section"><div className="contact-card-grid">{contacts.map(([title,text,email,response])=><article className="contact-card" key={title}><span className="contact-icon">↗</span><h2>{title}</h2><p>{text}</p><a href={'mailto:' + email}>{email}</a><small>{response}</small></article>)}</div></section>
    <section className="company-section company-muted"><div className="contact-form-layout"><div className="contact-form-copy"><SectionHeading kicker="Send a Message" title="We’ll Get Back to You" /><p>Choose the subject that best fits your message so it reaches the right team.</p><div className="contact-direct"><span>Prefer email?</span><a href="mailto:support@tesla-inc.pro">support@tesla-inc.pro</a></div></div><form className="contact-form" onSubmit={event=>{event.preventDefault();setSent(true);}}><label>Full Name *<input name="name" required placeholder="Your name" /></label><label>Email Address *<input name="email" type="email" required placeholder="you@example.com" /></label><label>Subject<select name="subject" value={subject} onChange={event=>setSubject(event.target.value)}><option value="">Select a subject…</option>{['Investor Support','KYC Verification','Deposit / Withdrawal','AI Plans','Projects','Membership','Compliance / Legal','Partnership / Business','Press / Media','Other'].map(v=><option key={v}>{v}</option>)}</select></label><label>Message *<textarea name="message" required rows="6" placeholder="How can we help?" /></label><button className="company-button" type="submit">{sent ? 'Message Ready' : 'Send Message'} <span>→</span></button>{sent&&<p className="contact-form-note">The form is ready, but message delivery still needs a contact service connection.</p>}</form></div></section>
    <section className="company-section"><div className="faq-wrap"><SectionHeading kicker="Self-Service" title="Common Questions" /><div className="faq-list">{faq.map(([question,href])=><a href={href} key={question}><span>{question}</span><span>→</span></a>)}</div><div className="faq-note"><p>For the fastest resolution, existing investors should log into their dashboard and use the in-app support chat for account-specific queries.</p><a href="/invest/login">Log in to dashboard <span>→</span></a></div></div></section>
  </>;
}

export default function CompanyPages({ path }) {
  const page = path === '/careers' ? 'careers' : path === '/press' ? 'press' : path === '/contact' ? 'contact' : 'about';
  const content = page === 'careers' ? <CareersPage /> : page === 'press' ? <PressPage /> : page === 'contact' ? <ContactPage /> : <AboutPage />;
  return <main className="login-site company-site"><SiteHeader />{content}<SiteFooter /></main>;
}

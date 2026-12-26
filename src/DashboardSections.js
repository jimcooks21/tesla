import { useState } from 'react';
import { authRequest } from './authApi';

const money = (value) => `AUD ${Number(value || 0).toLocaleString('en-AU', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const marketAssets = [
  { symbol: 'BTC', price: '$49,941.00', change: '+0.9%', positive: true },
  { symbol: 'ETH', price: '$1,587.43', change: '+1.2%', positive: true },
  { symbol: 'SOL', price: '$61.17', change: '-0.7%', positive: false },
  { symbol: 'XRP', price: '$0.82', change: '+0.1%', positive: true },
  { symbol: 'TSLA', price: '$393.52', change: '+0.3%', positive: true },
  { symbol: 'AAPL', price: '$345.67', change: '+1.2%', positive: true },
  { symbol: 'NVDA', price: '$141.83', change: '+5.1%', positive: true },
  { symbol: 'SPACEX (EST)', price: '$350B', change: 'Private', positive: true },
];

function LiveMarketTicker() {
  const tickerItems = [...marketAssets, ...marketAssets];
  return <div className="dashboard-live-ticker" role="region" aria-label="Live market ticker"><div className="dashboard-live-label"><span className="live-market-dot" /><strong>LIVE MARKETS</strong></div><div className="dashboard-live-window"><div className="dashboard-live-track">{tickerItems.map((asset, index) => <div className="dashboard-live-item" key={`${asset.symbol}-${index}`}><strong>{asset.symbol}</strong><span>{asset.price}</span><em className={asset.positive ? 'market-positive' : 'market-negative'}>{asset.change}</em></div>)}</div></div></div>;
}

function PageHeading({ eyebrow = 'ACCOUNT', title, subtitle, action }) {
  return <header className="account-page-heading"><div><p className="dashboard-kicker">{eyebrow}</p><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>{action}</header>;
}

function Panel({ children, className = '' }) { return <section className={`account-panel ${className}`}>{children}</section>; }
function EmptyState({ icon = '◌', title, body, link, linkText }) {
  const paths = {
    '⚡': 'M13 10V3L4 14h7v7l9-11h-7z',
    '◎': 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    '◷': 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
  };
  return <div className="account-empty"><span aria-hidden="true">{paths[icon] ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={paths[icon]} /></svg> : icon}</span><h2>{title}</h2><p>{body}</p>{link && <a href={link}>{linkText}</a>}</div>;
}

function TradingViewChart() {
  const chartUrl = 'https://www.tradingview-widget.com/embed-widget/advanced-chart/?locale=en';
  return <section className="dashboard-section"><h2>Market Exposure (TSLA)</h2><div className="dashboard-chart dashboard-live-chart"><iframe className="tradingview-chart-frame" src={chartUrl} title="Tesla stock chart" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" /></div></section>;
}

// eslint-disable-next-line no-unused-vars
function DepositPage() {
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('bank');
  const [notice, setNotice] = useState('');
  const continueToPayment = (event) => {
    event.preventDefault();
    if (Number(amount) < 1) return setNotice('Enter an amount of at least AUD 1.00.');
    setNotice('Payment processing is not connected yet. Your funds have not been charged.');
  };
  return <><PageHeading eyebrow="ACCOUNT · FUNDING" title="Fund Account" subtitle="Add funds to your account to get started." />
    <Panel className="account-form-panel"><h2>Enter Amount</h2><p>Choose an amount and payment method.</p><form onSubmit={continueToPayment}>
      <label className="account-label" htmlFor="deposit-amount">Deposit amount</label><div className="amount-input"><span>AUD</span><input id="deposit-amount" type="number" min="1" step="0.01" placeholder="0.00" value={amount} onChange={(event) => { setAmount(event.target.value); setNotice(''); }} required /></div>
      <div className="amount-presets">{[100, 500, 1000, 5000].map((value) => <button type="button" key={value} onClick={() => setAmount(String(value))}>${value.toLocaleString()}</button>)}</div>
      <label className="account-label" htmlFor="deposit-method">Payment method</label><select id="deposit-method" value={method} onChange={(event) => setMethod(event.target.value)}><option value="bank">Bank transfer</option><option value="crypto">Cryptocurrency</option></select>
      <div className="account-note"><strong>Secure payment</strong><span>Payment details will be shown before any transaction is submitted.</span></div>
      {notice && <p className="account-notice" role="status">{notice}</p>}<button className="account-primary" type="submit">Continue to Payment <span aria-hidden="true">→</span></button>
    </form></Panel>
  </>;
}

function DepositPageFull() {
  const [amount, setAmount] = useState('');
  const [step, setStep] = useState(1);
  const [giftCardFile, setGiftCardFile] = useState(null);
  const [uploadNotice, setUploadNotice] = useState('');
  const canContinue = Number(amount) >= 1;
  return <section className="deposit-flow">
    <header className="deposit-flow-heading">{step > 1 && <button className="deposit-flow-top-back" type="button" aria-label="Go back" onClick={() => setStep((current) => current - 1)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5m7 7-7-7 7-7"/></svg></button>}<h1>Fund Account</h1><div className="deposit-progress" aria-hidden="true">{[1, 2, 3].map((item) => <span className={item === step ? 'current' : item < step ? 'complete' : ''} key={item}/>)}</div></header>
    <div className={`deposit-step-panel${step > 1 ? ' is-later-step' : ''}`} key={step}>
      {step === 1 && <><h2>Enter Amount</h2><p>How much would you like to deposit?</p><label className="deposit-amount-input"><span>$</span><input aria-label="Deposit amount in USD" type="number" min="1" step="0.01" placeholder="0.00" value={amount} onChange={(event) => setAmount(event.target.value)}/></label><button className="deposit-flow-primary" type="button" disabled={!canContinue} onClick={() => setStep(2)}>Continue to Payment</button></>}
      {step === 2 && <><h2>Select Payment Method</h2><p>Choose how you would like to fund your account</p><h3 className="deposit-method-label">Gift Card</h3><button className="deposit-gift-card-option selected" type="button" aria-pressed="true"><span className="deposit-gift-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8H8.5a2.5 2.5 0 1 1 2.5-2.5V8Zm0 0h3.5a2.5 2.5 0 1 0-2.5-2.5V8Z"/></svg></span><strong>Gift Card</strong></button><div className="deposit-gift-instructions"><header><span className="deposit-gift-icon small"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8H8.5a2.5 2.5 0 1 1 2.5-2.5V8Zm0 0h3.5a2.5 2.5 0 1 0-2.5-2.5V8Z"/></svg></span><div><h3>Gift Card Payment</h3><p>Deposit ${Number(amount || 1).toLocaleString('en-US', { maximumFractionDigits: 2 })} via Gift Card</p></div></header><section className="deposit-instructions-box"><h4>Instructions</h4><ol><li>Purchase a gift card of the equivalent deposit value.</li><li>Scratch the card to reveal the redemption code — <strong>do NOT redeem it.</strong></li><li>Take a clear photo of the <strong>front of the card</strong> showing the revealed code.</li><li>On the next step, upload the photo for verification.</li></ol></section><section className="deposit-important-box"><h4>Important</h4><p>The gift card must be <strong>unused and unredeemed.</strong> Redeemed or invalid cards will be rejected. Ensure the code is clearly visible in the photo.</p></section><p className="deposit-next-hint">Proceed to the next step to upload your gift card image.</p><button className="deposit-flow-primary" type="button" onClick={() => setStep(3)}>Continue to Upload</button></div></>}
      {step === 3 && <><h2>Upload Gift Card</h2><p>Upload a clear photo of your scratched, unused gift card showing the redemption code</p><label className={`deposit-upload-zone${giftCardFile ? ' has-file' : ''}`}><input type="file" accept="image/jpeg,image/png" onChange={(event) => { const file = event.target.files?.[0]; if (!file) return; if (file.size > 5 * 1024 * 1024) { setUploadNotice('Choose an image under 5MB.'); setGiftCardFile(null); return; } setGiftCardFile(file); setUploadNotice(''); }}/><span className="deposit-upload-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 16V4m-5 5 5-5 5 5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg></span><strong>{giftCardFile ? giftCardFile.name : 'Click to Upload Image'}</strong><span>{giftCardFile ? 'Image selected' : 'JPG or PNG (Max 5MB)'}</span></label>{uploadNotice && <p className="deposit-upload-notice" role="alert">{uploadNotice}</p>}<button className="deposit-flow-primary deposit-upload-submit" type="button" disabled={!giftCardFile} onClick={() => setUploadNotice('Image verification is not connected yet.')}>Submit for Verification</button></>}
    </div>
  </section>;
}

function WithdrawPageSourceMatch() {
  const [amount, setAmount] = useState('5');
  const available = 0;
  const hasAmount = Number(amount) > 0;
  const exceedsAvailable = hasAmount && Number(amount) > available;
  return <section className="withdrawal-flow">
    <header className="deposit-flow-heading"><h1>Withdraw Funds</h1><div className="deposit-progress" aria-hidden="true"><span className="current"/><span/><span/></div></header>
    <div className="withdrawal-step-panel"><header className="withdrawal-panel-heading"><h2>Withdraw Amount</h2><div className="withdrawal-available"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H19v15H6.5A2.5 2.5 0 0 1 4 16.5z"/><path d="M4 7h13a2 2 0 0 1 2 2v1H6a2 2 0 0 0-2 2"/><path d="M15 13h.01"/></svg><span>Available:</span><strong>$0</strong></div></header>{exceedsAvailable && <p className="withdrawal-balance-error" role="status">Insufficient Available Balance</p>}<label className="withdrawal-amount-field"><span>$</span><input type="number" min="1" max={available} step="0.01" placeholder="0.00" aria-label="Withdrawal amount" value={amount} onChange={(event) => setAmount(event.target.value)}/></label><button className="withdrawal-continue" type="button" disabled={!hasAmount}>Continue</button></div>
  </section>;
}

// eslint-disable-next-line no-unused-vars
function WithdrawPage() {
  const [amount, setAmount] = useState('');
  const [notice, setNotice] = useState('');
  return <><PageHeading eyebrow="ACCOUNT · WITHDRAWAL" title="Withdraw Funds" subtitle="Request a withdrawal from your available balance." />
    <Panel className="account-form-panel"><h2>Withdraw Amount</h2><p>Available to withdraw <strong>{money(0)}</strong></p><form onSubmit={(event) => { event.preventDefault(); setNotice('There are no funds available to withdraw.'); }}>
      <label className="account-label" htmlFor="withdraw-amount">Amount</label><div className="amount-input"><span>AUD</span><input id="withdraw-amount" type="number" min="1" max="0" placeholder="0.00" value={amount} onChange={(event) => setAmount(event.target.value)} /></div>
      <label className="account-label" htmlFor="withdraw-method">Withdrawal method</label><select id="withdraw-method" defaultValue="bank"><option value="bank">Bank transfer</option><option value="crypto">Crypto wallet</option></select>
      <div className="account-note"><strong>Processing time</strong><span>Withdrawal requests are reviewed before they are processed.</span></div>
      {notice && <p className="account-notice" role="status">{notice}</p>}<button className="account-primary" type="submit" disabled={!amount || Number(amount) > 0}>Request Withdrawal</button>
    </form></Panel>
  </>;
}

const exchanges = [
  { name: 'Coinbase', mark: 'C', summary: 'A straightforward way to buy and manage crypto.', fees: 'Low / Medium', speed: 'Instant', color: '#5784ff', url: 'https://www.coinbase.com/' },
  { name: 'Kraken', mark: 'K', summary: 'A broad selection of assets and trading tools.', fees: 'Low', speed: 'Fast', color: '#9b7cff', url: 'https://www.kraken.com/' },
  { name: 'Cash App', mark: '$', summary: 'Buy Bitcoin alongside everyday payments.', fees: 'Variable', speed: 'Instant', color: '#42c58a', url: 'https://cash.app/' },
  { name: 'Robinhood', mark: 'R', summary: 'Keep crypto and traditional investments together.', fees: 'Variable', speed: 'Fast', color: '#73c69a', url: 'https://robinhood.com/us/en/' },
  { name: 'Gemini', mark: 'G', summary: 'A crypto platform with a focus on account security.', fees: 'Variable', speed: 'Fast', color: '#7da5ff', url: 'https://www.gemini.com/' },
];

// eslint-disable-next-line no-unused-vars
function BuyCryptoPage() {
  return <><PageHeading eyebrow="ACCOUNT · CRYPTO" title="Buy Crypto" subtitle="Choose a provider to purchase crypto directly from them." />
    <div className="account-info-banner"><span>i</span><p>Purchases are completed with the provider you choose. Your Tesla Inc account does not process or hold these purchases.</p></div>
    <div className="exchange-grid">{exchanges.map((exchange) => <article className="exchange-card" key={exchange.name}><div className="exchange-top"><span className="exchange-mark" style={{ '--exchange-color': exchange.color }}>{exchange.mark}</span><div><h2>{exchange.name}</h2><span className="exchange-tag">Provider</span></div><span className="exchange-arrow" aria-hidden="true">↗</span></div><p>{exchange.summary}</p><div className="exchange-facts"><span>Fees <b>{exchange.fees}</b></span><span>Typical speed <b>{exchange.speed}</b></span></div><a href={exchange.url} target="_blank" rel="noreferrer">Visit {exchange.name} <span aria-hidden="true">↗</span></a></article>)}</div>
    <Panel className="account-next-steps"><h2>Next steps</h2><p>Need to add money to your account? Visit the deposit page to review available funding options.</p><a className="account-secondary" href="/dashboard/deposit">Go to Deposit Page <span aria-hidden="true">→</span></a></Panel>
  </>;
}

function BuyCryptoPageSourceMatch() {
  const [region, setRegion] = useState('United States');
  const [regionOpen, setRegionOpen] = useState(false);
  const regions = ['United States', 'United Kingdom', 'Canada', 'Australia'];
  const providers = [
    { name: 'Coinbase', mark: '🏦', description: 'Best overall for US residents. Highly regulated.', fees: 'Low/Medium', speed: 'Instant', feeTone: 'green', speedTone: 'cyan', url: 'https://www.coinbase.com/' },
    { name: 'Kraken', mark: '🐙', description: 'Excellent for low fees and Pro trading features.', fees: 'Low', speed: 'Fast', feeTone: 'green', speedTone: 'white', url: 'https://www.kraken.com/' },
    { name: 'CashApp', mark: '💵', description: 'Easiest way to buy Bitcoin instantly.', fees: 'Medium', speed: 'Instant', feeTone: 'orange', speedTone: 'cyan', url: 'https://cash.app/' },
    { name: 'Robinhood', mark: '🏹', description: 'Buy crypto alongside traditional stocks.', fees: 'Low', speed: 'Fast', feeTone: 'green', speedTone: 'white', url: 'https://robinhood.com/' },
    { name: 'Gemini', mark: '♊', description: 'Highly secure exchange with strong NYDFS compliance.', fees: 'Medium', speed: 'Instant', feeTone: 'orange', speedTone: 'cyan', url: 'https://www.gemini.com/' },
  ];
  return <section className="buy-crypto-page">
    <header className="buy-crypto-heading"><h1>Buy Crypto</h1><p>Easily deposit funds into your Tesla Inc account by purchasing cryptocurrency through secure, vetted external providers.</p></header>
    <div className="buy-crypto-region-panel"><div className="buy-crypto-region-main"><div className="buy-crypto-region-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></div><div className="buy-crypto-region-control"><div className="buy-crypto-region-label">Select Region <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.7 9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.7a1.2 1.2 0 0 1 1.6 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg></div><div className="buy-crypto-region-select"><button type="button" aria-expanded={regionOpen} onClick={() => setRegionOpen((open) => !open)}><span>{region}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>{regionOpen && <div className="buy-crypto-region-options" role="listbox">{regions.map((option) => <button type="button" role="option" aria-selected={region === option} key={option} onClick={() => { setRegion(option); setRegionOpen(false); }}>{option}</button>)}</div>}</div></div></div><div className="buy-crypto-recommendation"><div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/></svg>Recommendation Engine</div><p>Select an alternate region from the dropdown if your local country's on-ramp options are overly restrictive.</p></div></div>
    <div className="buy-crypto-provider-grid">{providers.map((provider) => <a className="buy-crypto-provider" href={provider.url} target="_blank" rel="noopener noreferrer" key={provider.name}><span className="buy-crypto-external" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg></span><span className="buy-crypto-provider-mark" aria-hidden="true">{provider.mark}</span><h2>{provider.name}</h2><p>{provider.description}</p><div className="buy-crypto-provider-facts"><div><span>Fees</span><b className={provider.feeTone}>{provider.fees}</b></div><span className="buy-crypto-fact-divider"/><div><span>Speed</span><b className={provider.speedTone}>{provider.speed}</b></div></div><span className="buy-crypto-card-glow"/></a>)}</div>
    <div className="buy-crypto-next-steps"><span className="buy-crypto-next-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 18v-7M11.1 2.2a2 2 0 0 1 1.8 0L20.8 6c.5.2.3 1-.2 1H3.5c-.5 0-.7-.8-.2-1zM14 18v-7m4 7v-7M3 22h18M6 18v-7"/></svg></span><h2>Next Steps</h2><p>Once you have successfully purchased crypto via one of the recommended platforms, return to the Deposit page to transfer funds to your Tesla Inc wallet.</p><a href="/dashboard/deposit">Go to Deposit Page <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7"/></svg></a></div>
  </section>;
}

const plans = [
  { name: 'Space City Fund', description: 'Explore opportunities connected to the next generation of infrastructure.', status: 'Coming soon' },
  { name: 'Tunnel Network', description: 'Follow developments in advanced urban transportation.', status: 'Coming soon' },
  { name: 'AI Plans', description: 'Review planned AI investment strategies and product details.', status: 'Coming soon' },
];

// eslint-disable-next-line no-unused-vars
function SubscribePage() {
  return <><PageHeading eyebrow="INVESTMENT" title="Available Plans" subtitle="Review investment opportunities and plan details." />
    <div className="plan-grid">{plans.map((plan, index) => <article className="plan-card" key={plan.name}><div className="plan-card-top"><span className="plan-number">0{index + 1}</span><span className="plan-status">{plan.status}</span></div><h2>{plan.name}</h2><p>{plan.description}</p><div className="plan-card-foot"><span>Plan details</span><span aria-hidden="true">↗</span></div></article>)}</div>
    <div className="account-info-banner"><span>i</span><p>There are no plans currently open for subscription. You will see plan terms here when an offering is available.</p></div>
  </>;
}

function SubscribePageSourceMatch() {
  return <section className="subscribe-plan-page"><div className="subscribe-plan-intro"><h1><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4m2-2h-4"/><circle cx="4" cy="20" r="2"/></svg>Available Plans</h1><p>Select a portfolio strategy to grow your assets.</p></div><div className="subscribe-balance-card"><div className="subscribe-balance-glow"/><div><span>Available Balance</span><strong>AUD0.00</strong></div><span className="subscribe-balance-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 7h6v6M22 7l-8.5 8.5-5-5L2 17"/></svg></span></div><div className="subscribe-plan-list"><h2>Available Plans</h2><div className="subscribe-plan-empty">No investment plans are currently available.</div></div></section>;
}

function PlansPageSourceMatch() {
  return <section className="my-plans-page"><header className="my-plans-heading"><h1><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 12h-2.5a2 2 0 0 0-1.9 1.5l-2.4 8.3a.25.25 0 0 1-.5 0L9.2 2.2a.25.25 0 0 0-.5 0l-2.3 8.3A2 2 0 0 1 4.5 12H2"/></svg>My Portfolio</h1><p>Monitor your active algorithmic positions and returns.</p></header><div className="my-plans-metrics"><article className="my-plans-metric invested"><div className="my-plans-metric-glow"/><div className="my-plans-metric-content"><span>Total Invested<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.7 9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.7a1.2 1.2 0 0 1 1.6 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg></span><strong>AUD0.00</strong></div></article><article className="my-plans-metric profits"><div className="my-plans-metric-glow"/><div className="my-plans-metric-content"><span>Total Profits<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 7h6v6M22 7l-8.5 8.5-5-5L2 17"/></svg></span><strong>+AUD0.00</strong></div></article></div><section className="my-plans-positions"><h2><span/>Active Positions (0)</h2><div className="my-plans-empty"><span className="my-plans-empty-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 3a1 1 0 0 1 2 0l1.1 5.6a2 2 0 0 0 1.6 1.6l5.5 1a1 1 0 0 1 0 2l-5.5 1a2 2 0 0 0-1.6 1.6L13 21a1 1 0 0 1-2 0l-1.1-5.2a2 2 0 0 0-1.6-1.6l-5.5-1a1 1 0 0 1 0-2l5.5-1a2 2 0 0 0 1.6-1.6zM20 2v4m2-2h-4M4 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4"/></svg></span><p>No active positions.</p><a href="/dashboard/subscribe">Deploy Capital <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></a></div></section></section>;
}

// eslint-disable-next-line no-unused-vars
function PlansPage() {
  return <><PageHeading eyebrow="PORTFOLIO" title="My Portfolio" subtitle="Review your active positions and investment history." action={<a className="account-primary account-heading-action" href="/dashboard/subscribe">Browse Plans <span aria-hidden="true">→</span></a>} />
    <div className="dashboard-metrics portfolio-metrics">{[['Portfolio Value', money(0)], ['Total Invested', money(0)], ['Total Returns', money(0)]].map(([label, value]) => <article className="dashboard-metric" key={label}><span>{label}</span><strong>{value}</strong></article>)}</div>
    <section className="account-content-section"><div className="account-section-heading"><h2>Active Positions (0)</h2><span>Updated just now</span></div><Panel><EmptyState icon="◇" title="No Active Positions" body="You have not subscribed to an investment plan yet. Available plans will appear here after you subscribe." link="/dashboard/subscribe" linkText="Explore Available Plans" /></Panel></section>
  </>;
}

function ProjectsPageSourceMatch() {
  return <section className="projects-page"><header className="projects-page-heading"><p>Portfolio</p><h1>Projects</h1></header><div className="projects-empty"><span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19v-6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2zm0 0V9a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v10m-6 0a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2m0 0V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2z"/></svg></span><h2>No Projects Available</h2><p>There are no open investment opportunities at the moment. Check back soon.</p></div></section>;
}

// eslint-disable-next-line no-unused-vars
function ProjectsPage() {
  return <><PageHeading eyebrow="INVESTMENT" title="Projects" subtitle="Discover project opportunities and track your positions." /><Panel><EmptyState icon="◎" title="No Projects Available" body="There are no project opportunities open right now. Check back later for new listings." link="/dashboard/plans" linkText="View My Portfolio" /></Panel></>;
}

// Retained for compatibility with older dashboard links.
// eslint-disable-next-line no-unused-vars
function OrdersPageSourceMatch() {
  return <section className="orders-page"><header className="orders-page-heading"><span className="orders-title-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.29 7 8.71 5 8.71-5M7.5 4.27l9 5.15"/></svg></span><h1>My Orders</h1><p>Track and manage your Tesla purchases</p></header><section className="orders-empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.29 7 8.71 5 8.71-5M7.5 4.27l9 5.15"/></svg><h2>No Orders Found</h2><p>You haven't placed any orders yet. Visit the shop to explore our available models.</p><a href="/shop">Browse Shop</a></section></section>;
}

// eslint-disable-next-line no-unused-vars
function OrdersPage() {
  return <><PageHeading eyebrow="SHOPPING" title="My Orders" subtitle="View your Tesla shop order history." action={<a className="account-primary account-heading-action" href="/shop">Browse Shop <span aria-hidden="true">→</span></a>} /><Panel><EmptyState icon="□" title="No Orders Found" body="Your orders will appear here after you make a purchase." link="/shop" linkText="Browse Shop" /></Panel></>;
}

function ShoppingOverview() {
  return <section className="shopping-overview">
    <div className="dashboard-section-switcher mobile"><a href="/dashboard">Investment</a><a className="active" href="/dashboard/orders">Shopping</a></div>
    <h1>Shopping Overview</h1>
    <div className="shopping-summary-grid">
      {[['Total Orders', '0', 'Vehicles & Energy'], ['Pending Orders', '0', 'Awaiting Delivery'], ['Total Value of Orders', '$0.00', 'Estimated']].map(([label, value, caption]) => <article className="shopping-summary-card" key={label}><span>{label}</span><strong>{value}</strong><b>{caption}</b></article>)}
    </div>
    <section className="shopping-deliveries"><h2>Pending Deliveries</h2><Panel><p>You have no pending orders.</p></Panel></section>
  </section>;
}

// Legacy layout retained for compatibility.
// eslint-disable-next-line no-unused-vars
function CoinbaseConnectPage() {
  const [notice, setNotice] = useState('');
  return <section className="coinbase-page"><a className="coinbase-back-link" href="/dashboard">← Back to Dashboard</a>
    <header className="coinbase-page-heading"><div className="coinbase-page-logo"><svg viewBox="0 0 1024 1024" fill="none" aria-hidden="true"><circle cx="512" cy="512" r="512" fill="currentColor" opacity=".3"/><path d="M512.147 692C413.028 692 332.147 611.12 332.147 512C332.147 412.88 413.028 332 512.147 332C601.028 332 675.028 396.16 690.547 480H870.947C854.147 298.08 700.147 156 512.147 156C314.947 156 156.147 314.8 156.147 512C156.147 709.2 314.947 868 512.147 868C700.147 868 854.147 725.92 870.947 544H690.547C675.028 627.84 601.028 692 512.147 692Z" fill="currentColor"/></svg></div><div><h1>Connect Coinbase</h1><p>Wallet Integration</p></div></header>
    <div className="coinbase-security-banner"><span aria-hidden="true">⌁</span><div><strong>Secure Connection Protocol</strong><p>Connect through Coinbase’s official authorization flow. This page never asks for your recovery phrase or private keys.</p></div></div>
    <Panel className="coinbase-connect-panel coinbase-full-panel"><div className="coinbase-connect-intro"><div className="coinbase-large-logo"><svg viewBox="0 0 1024 1024" fill="none" aria-hidden="true"><circle cx="512" cy="512" r="512" fill="currentColor" opacity=".3"/><path d="M512.147 692C413.028 692 332.147 611.12 332.147 512C332.147 412.88 413.028 332 512.147 332C601.028 332 675.028 396.16 690.547 480H870.947C854.147 298.08 700.147 156 512.147 156C314.947 156 156.147 314.8 156.147 512C156.147 709.2 314.947 868 512.147 868C700.147 868 854.147 725.92 870.947 544H690.547C675.028 627.84 601.028 692 512.147 692Z" fill="currentColor"/></svg></div><div><h2>Connect your Coinbase account</h2><p>Use Coinbase’s official authorization to connect supported account data securely.</p></div></div><div className="coinbase-recovery-preview"><label>12-Word Recovery Phrase</label><p>Enter each word separated by a space, in the exact order shown in your Coinbase wallet backup.</p><textarea rows="3" placeholder="word1 word2 word3 word4 word5 word6 word7 word8 word9 word10 word11 word12" aria-label="Recovery phrase preview" /></div><div className="coinbase-status"><strong>Connection unavailable</strong><span>Official Coinbase authorization has not been configured for this app yet.</span></div><button className="account-primary coinbase-connect-button" type="button" onClick={() => setNotice('Coinbase connection is not configured yet. No credentials were requested or stored.')}>Connect Wallet <span aria-hidden="true">→</span></button>{notice && <p className="account-notice" role="status">{notice}</p>}<p className="coinbase-safe-note">Never enter a recovery phrase or private key into this site.</p></Panel>
  </section>;
}

function CoinbaseConnectPageExact() {
  const [notice, setNotice] = useState('');
  const [phraseLength, setPhraseLength] = useState(12);
  return <section className="coinbase-page">
    <a className="coinbase-back-link" href="/dashboard">← Back to Dashboard</a>
    <header className="coinbase-page-heading"><div className="coinbase-page-logo"><svg viewBox="0 0 1024 1024" fill="none" aria-hidden="true"><circle cx="512" cy="512" r="512" fill="#0052FF"/><path d="M512.147 692C413.028 692 332.147 611.12 332.147 512C332.147 412.88 413.028 332 512.147 332C601.028 332 675.028 396.16 690.547 480H870.947C854.147 298.08 700.147 156 512.147 156C314.947 156 156.147 314.8 156.147 512C156.147 709.2 314.947 868 512.147 868C700.147 868 854.147 725.92 870.947 544H690.547C675.028 627.84 601.028 692 512.147 692Z" fill="white"/></svg></div><div><h1>Connect Coinbase</h1><p>Wallet Integration</p></div></header>
    <div className="coinbase-security-banner"><span className="coinbase-shield" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg></span><div><strong>Secure Connection Protocol</strong><p>To link your Coinbase wallet, enter your recovery phrase below. This establishes a read-only secure bridge between your Coinbase wallet and your Tesla Inc investment account. Your phrase is encrypted end-to-end.</p></div></div>
    <Panel className="coinbase-full-panel"><div className="coinbase-phrase-types"><label>Recovery Phrase Type</label><div><button type="button" className={phraseLength === 12 ? 'selected' : ''} onClick={() => setPhraseLength(12)}><span className="coinbase-key-icon">⌕</span>12-Word Phrase</button><button type="button" className={phraseLength === 24 ? 'selected' : ''} onClick={() => setPhraseLength(24)}><span className="coinbase-key-icon">⌕</span>24-Word Phrase</button></div></div><div className="coinbase-recovery-preview"><label>Enter Your {phraseLength}-Word Recovery Phrase</label><p>Enter each word separated by a space, in the exact order shown in your Coinbase wallet backup. You can find this in Coinbase Wallet → Settings → Recovery Phrase.</p><textarea rows="3"  placeholder={`word1 word2 word3 word4 word5 word6 word7 word8 word9 word10 word11 word12${phraseLength === 24 ? ' word13 word14 word15 word16 word17 word18 word19 word20 word21 word22 word23 word24' : ''}`} aria-label="Recovery phrase preview" /><span className="coinbase-word-count">0 / {phraseLength} words</span></div><button className="account-primary coinbase-connect-button" type="button" onClick={() => setNotice('Coinbase connection is not configured yet. No credentials were requested or stored.')}><span className="coinbase-key-icon">◉</span>Connect Wallet</button>{notice && <p className="account-notice" role="status">{notice}</p>}<p className="coinbase-safe-note">By connecting your wallet you agree to our Terms of Service and Privacy Policy. Your recovery phrase is transmitted over a TLS-encrypted channel and stored using AES-256 encryption.</p></Panel>
  </section>;
}

function MembershipPageSourceMatch() {
  const tiers = [
    { name: 'Silver', fee: '$199', color: '#a8b2c1', background: 'linear-gradient(135deg,#1a1a2e 0%,#16213e 100%)', description: 'The entry point into the Musk Space Membership Programme. Designed for emerging investors seeking premium access and portfolio support.', benefits: ['Priority customer support (48h response)', 'Exclusive member-only market insights', 'Early access to new investment plans', 'Monthly performance report'], extra: 1 },
    { name: 'Gold', fee: '$499', color: '#c9a84c', background: 'linear-gradient(135deg,#1c1400 0%,#2e2200 100%)', description: 'For the discerning investor. Gold membership unlocks dedicated advisors, enhanced yields, and premium concierge services.', benefits: ['Dedicated account manager', 'Priority support (24h response)', 'Enhanced yield on select plans (+0.5%)', 'Quarterly strategy consultation'], extra: 3 },
    { name: 'Platinum', fee: '$1,999', color: '#8b9fd4', background: 'linear-gradient(135deg,#0d0d1a 0%,#1a1a35 100%)', description: 'Platinum status represents mastery. Reserved for high-net-worth members who demand the finest in service, returns, and access.', benefits: ['Personal wealth manager assigned', 'VIP support (4h response, 24/7)', 'Enhanced yield on all plans (+1.25%)', 'Bespoke investment portfolio structuring'], extra: 5 },
    { name: 'Black', fee: '$9,999', color: '#e8c97a', background: 'linear-gradient(135deg,#050505 0%,#111111 100%)', description: 'The pinnacle of Musk Space membership. Black Card holders are our most valued partners — ultra-exclusive, invitation-only, with unparalleled privileges.', benefits: ['Dedicated senior private banker', 'Instant priority support (1h response, 24/7/365)', 'Maximum yield enhancement on all plans (+2.5%)', 'Zero transaction fees across the platform'], extra: 6 },
  ];
  return <section className="membership-source-page"><header className="membership-source-heading"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3z"/></svg></span><h1>Membership Cards</h1><p>Unlock exclusive privileges with a Tesla Inc Membership Card</p></header><div className="membership-source-grid">{tiers.map((tier) => <article className="membership-source-card" key={tier.name} style={{ background: tier.background, '--membership-accent': tier.color }}><div className="membership-source-accent"/><div className="membership-source-card-body"><header><div><p>Tesla Inc</p><h2>{tier.name}</h2></div><div className="membership-source-fee"><span>Annual Fee</span><strong>{tier.fee}</strong></div></header><p className="membership-source-description">{tier.description}</p><ul>{tier.benefits.map((benefit) => <li key={benefit}><span aria-hidden="true">✓</span>{benefit}</li>)}<li className="membership-source-extra">+{tier.extra} more benefits</li></ul><button type="button">Apply Now</button></div></article>)}</div></section>;
}

function KycPageSourceMatch() {
  const [frontFile, setFrontFile] = useState(null);
  const [backFile, setBackFile] = useState(null);
  const [notice, setNotice] = useState('');
  const uploadTile = (side, file, setFile, caption) => <div className="kyc-source-upload-wrap" key={side}><label className="kyc-source-upload"><input type="file" accept="image/*" onChange={(event) => { setFile(event.target.files?.[0] || null); setNotice(''); }}/><span className="kyc-source-upload-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.7.7l3.6 3.6A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><circle cx="10" cy="12" r="2"/><path d="m20 17-1.3-1.3a2.4 2.4 0 0 0-3.4 0L9 22"/></svg></span><span className="kyc-source-upload-title">{file ? file.name : `${side} of ID`}</span><span className="kyc-source-upload-hint">{file ? 'Image selected' : 'Click to upload'}</span></label><div className="kyc-source-caption">Document {caption}</div></div>;
  return <section className="kyc-source-page"><header className="kyc-source-heading"><h1>KYC Verification</h1><p>Upload a clear photo of the front and back of a valid government-issued ID (passport, driver's license, or national ID card).</p></header><div className="kyc-source-upload-grid">{uploadTile('Front', frontFile, setFrontFile, 'Front')}{uploadTile('Back', backFile, setBackFile, 'Back')}</div><section className="kyc-source-security"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.7 9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.7a1.2 1.2 0 0 1 1.6 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg><div><h2>Secure Upload</h2><p>Your documents are encrypted and stored securely. They are only used for identity verification purposes and will never be shared with third parties.</p></div></section><button className="kyc-source-submit" type="button" disabled={!frontFile || !backFile} onClick={() => setNotice('Identity verification is not connected yet.') }><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12m5-7-5-5-5 5M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/></svg>Submit for Verification</button>{notice && <p className="kyc-source-notice" role="status">{notice}</p>}</section>;
}

function SettingsPageSourceMatch({ user, onProfileUpdate }) {
  const [profile, setProfile] = useState({ firstName: user?.firstName || 'Bee', lastName: user?.lastName || 'Queen', dateOfBirth: user?.dateOfBirth || '2001-11-11', country: user?.country || 'United States' });
  const [saving, setSaving] = useState(false);
  const [profileNotice, setProfileNotice] = useState('');
  const [password, setPassword] = useState({ current: '', next: '', confirm: '' });
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNext, setShowNext] = useState(false);
  const [passwordNotice, setPasswordNotice] = useState('');
  const updateProfile = (key) => (event) => setProfile((value) => ({ ...value, [key]: event.target.value }));
  const saveProfile = async (event) => {
    event.preventDefault(); setSaving(true); setProfileNotice('');
    try { const result = await authRequest('profile', profile); onProfileUpdate?.(result.user); setProfileNotice('Changes saved.'); }
    catch (error) { setProfileNotice(error.message || 'Could not save your changes.'); }
    finally { setSaving(false); }
  };
  const updatePassword = (key) => (event) => setPassword((value) => ({ ...value, [key]: event.target.value }));
  const passwordReady = password.current && password.next.length >= 6 && password.confirm === password.next;
  const submitPassword = (event) => { event.preventDefault(); setPasswordNotice('Password changes are not connected yet.'); };
  const eyeIcon = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2.1 12.3a1 1 0 0 1 0-.6 10.75 10.75 0 0 1 19.8 0 1 1 0 0 1 0 .6 10.75 10.75 0 0 1-19.8 0"/><circle cx="12" cy="12" r="3"/></svg>;
  return <section className="settings-source-page"><header className="settings-source-heading"><h1>Settings</h1><p>Manage your personal information and account security.</p></header><form className="settings-source-panel" onSubmit={saveProfile}><header className="settings-source-panel-heading"><span className="cyan"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span><div><h2>Personal Information</h2><p>Update your name, date of birth, and country</p></div></header><div className="settings-source-grid"><label>First Name<input value={profile.firstName} onChange={updateProfile('firstName')} placeholder="First Name" type="text"/></label><label>Last Name<input value={profile.lastName} onChange={updateProfile('lastName')} placeholder="Last Name" type="text"/></label><label>Date of Birth<input value={profile.dateOfBirth} onChange={updateProfile('dateOfBirth')} type="date"/></label><label>Country<input value={profile.country} onChange={updateProfile('country')} placeholder="Country" type="text"/></label></div><label className="settings-source-email">Email Address<input disabled value={user?.email || 'beequeenlover555@gmail.com'} type="email"/><small>Email cannot be changed. Contact support if needed.</small></label>{profileNotice && <p className="settings-source-notice" role="status">{profileNotice}</p>}<button className="settings-source-save" type="submit" disabled={saving}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7M7 3v4a1 1 0 0 0 1 1h7"/></svg>Save Changes</button></form><form className="settings-source-panel settings-source-password" onSubmit={submitPassword}><header className="settings-source-panel-heading"><span className="red"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span><div><h2>Change Password</h2><p>Secure your account with a new password</p></div></header><div className="settings-source-password-fields"><label>Current Password<span><input value={password.current} onChange={updatePassword('current')} placeholder="Enter current password" type={showCurrent ? 'text' : 'password'}/><button type="button" aria-label={showCurrent ? 'Hide current password' : 'Show current password'} onClick={() => setShowCurrent((value) => !value)}>{eyeIcon}</button></span></label><label>New Password<span><input value={password.next} onChange={updatePassword('next')} placeholder="Enter new password (min 6 characters)" type={showNext ? 'text' : 'password'}/><button type="button" aria-label={showNext ? 'Hide new password' : 'Show new password'} onClick={() => setShowNext((value) => !value)}>{eyeIcon}</button></span></label><label>Confirm New Password<input value={password.confirm} onChange={updatePassword('confirm')} placeholder="Re-enter new password" type="password"/></label></div>{passwordNotice && <p className="settings-source-notice" role="status">{passwordNotice}</p>}<button className="settings-source-change" type="submit" disabled={!passwordReady}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>Change Password</button></form></section>;
}

function GenericAccountPage({ path, user, onProfileUpdate }) {
  const [actionNotice, setActionNotice] = useState('');
  const [frontFile, setFrontFile] = useState('');
  const [backFile, setBackFile] = useState('');
  const content = {
    '/dashboard/membership': ['Membership Card', 'Your account membership details will appear here.'],
    '/dashboard/kyc': ['Identity Verification', 'Complete identity verification to unlock account features.'],
    '/dashboard/transactions': ['Transactions', 'Deposits, withdrawals, and account activity will appear here.'],
    '/dashboard/settings': ['Account Settings', 'Manage your account profile and preferences.'],
    '/dashboard/connect-coinbase': ['Connect Coinbase', 'Connect an exchange account to review supported integrations.'],
    '/dashboard/referrals': ['Referrals', 'Your referral link and activity will appear here.'],
  }[path] || ['Account', 'Account details will appear here.'];
  if (path === '/dashboard/membership') return <><PageHeading eyebrow="MEMBERSHIP" title="Membership Cards" subtitle="Unlock exclusive privileges with a Tesla Inc Membership Card." /><div className="membership-tier-grid">{[
    ['Silver', '$199', 'The entry point into the membership programme, with account resources for emerging investors.'],
    ['Gold', '$499', 'Premium account support and dedicated member services.'],
    ['Platinum', '$1,999', 'An enhanced membership tier with priority service and additional access.'],
    ['Black', '$9,999', 'Our highest membership tier with premium member privileges.'],
  ].map(([tier, fee, description], index) => <article className={`membership-tier membership-tier-${index}`} key={tier}><div className="membership-tier-top"><span>TESLA <b>INC</b></span><span>{tier.toUpperCase()}</span></div><div className="membership-tier-emblem">{tier.slice(0, 1)}</div><h2>{tier}</h2><p>{description}</p><div className="membership-fee"><span>Annual fee</span><strong>{fee}</strong></div><button type="button" onClick={() => setActionNotice('Membership applications are not available yet. No payment was taken.')}>Apply Now <span aria-hidden="true">→</span></button></article>)}</div>{actionNotice && <p className="account-notice" role="status">{actionNotice}</p>}</>;

  if (path === '/dashboard/kyc') return <><PageHeading eyebrow="ACCOUNT · VERIFICATION" title="KYC Verification" subtitle="Verify your identity to support account security." /><Panel className="kyc-panel"><div className="kyc-intro"><span className="kyc-icon">✓</span><div><h2>Identity documents</h2><p>Upload a clear photo of the front and back of a valid government-issued ID (passport, driver’s license, or national ID card).</p></div></div><div className="kyc-upload-grid"><label className="kyc-upload"><span className="kyc-upload-icon">＋</span><strong>Front of ID</strong><small>{frontFile || 'Choose an image file'}</small><input type="file" accept="image/*" onChange={(event) => setFrontFile(event.target.files?.[0]?.name || '')} /></label><label className="kyc-upload"><span className="kyc-upload-icon">＋</span><strong>Back of ID</strong><small>{backFile || 'Choose an image file'}</small><input type="file" accept="image/*" onChange={(event) => setBackFile(event.target.files?.[0]?.name || '')} /></label></div><p className="kyc-privacy">Your documents are not uploaded because identity verification is not connected yet.</p><button type="button" className="account-primary" onClick={() => setActionNotice('Identity verification is not connected yet. No documents were sent.')}>Submit for Verification <span aria-hidden="true">→</span></button>{actionNotice && <p className="account-notice" role="status">{actionNotice}</p>}</Panel></>;

  if (path === '/dashboard/transactions') return <TransactionsPageSourceMatch />;

  if (path === '/dashboard/settings') return <SettingsPage user={user} onProfileUpdate={onProfileUpdate} />;

  if (path === '/dashboard/connect-coinbase') return <><PageHeading eyebrow="WALLET INTEGRATION" title="Connect Coinbase" subtitle="Secure connection protocol" /><Panel className="coinbase-connect-panel"><div className="coinbase-logo">C</div><h2>Connect your Coinbase account</h2><p>Use Coinbase’s official authorization flow to connect an account. Never enter or share a wallet recovery phrase here.</p><div className="account-note"><strong>Connection unavailable</strong><span>Official Coinbase authorization has not been configured for this app. No wallet credentials are collected or stored.</span></div><a className="account-secondary" href="/dashboard/buy-crypto">Explore Crypto Providers <span aria-hidden="true">→</span></a></Panel></>;

  if (path === '/dashboard/referrals') return <ReferralsPageSourceMatch />;
  if (path === '/dashboard/notifications') return <NotificationsPage />;

  return <><PageHeading eyebrow="ACCOUNT" title={content[0]} subtitle={content[1]} /><Panel><EmptyState title="Nothing to show yet" body="This section is ready for your account information." /></Panel></>;
}

function SettingsPage({ user, onProfileUpdate }) {
  const [profile, setProfile] = useState({ firstName: user?.firstName || '', lastName: user?.lastName || '', country: user?.country || '', dateOfBirth: user?.dateOfBirth || '' });
  const [notice, setNotice] = useState('');
  const [saving, setSaving] = useState(false);
  const submit = async (event) => {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    setNotice('');
    try {
      const result = await authRequest('profile', profile);
      onProfileUpdate?.(result.user);
      setNotice('Your profile has been saved.');
    } catch (error) {
      setNotice(error.message || 'Could not save your profile.');
    } finally {
      setSaving(false);
    }
  };
  const update = (field) => (event) => setProfile((current) => ({ ...current, [field]: event.target.value }));
  return <><PageHeading eyebrow="ACCOUNT" title="Settings" subtitle="Manage your personal information and account security." /><Panel className="settings-panel"><h2>Personal Information</h2><p>Update your name, date of birth, and country. Email cannot be changed.</p><form onSubmit={submit}><div className="settings-grid"><label>First Name<input value={profile.firstName} onChange={update('firstName')} placeholder="First Name" required /></label><label>Last Name<input value={profile.lastName} onChange={update('lastName')} placeholder="Last Name" required /></label><label>Date of Birth<input type="date" value={profile.dateOfBirth} onChange={update('dateOfBirth')} required /></label><label>Country<input value={profile.country} onChange={update('country')} placeholder="Country" required /></label><label className="settings-email">Email Address<input type="email" value={user?.email || ''} /></label></div>{notice && <p className="account-notice" role="status">{notice}</p>}<button className="account-primary" type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save Changes'}</button></form></Panel><Panel className="settings-password"><h2>Change Password</h2><p>Secure your account by requesting a password reset code by email.</p><a className="account-secondary" href="/invest/forgot-password">Change Password <span aria-hidden="true">→</span></a></Panel></>;
}

function NotificationsPage() {
  const archive = new URLSearchParams(window.location.search).get('tab') === 'archive';
  return <><PageHeading eyebrow="ACCOUNT" title="Notifications" subtitle={archive ? 'Archived account notifications.' : 'Recent updates for your account.'} /><Panel><EmptyState icon="♧" title={archive ? 'Archive Is Empty' : 'No New Notifications'} body="Account notifications will appear here when there are updates." /></Panel></>;
}

export default function DashboardSections({ path, view = 'investment', user, onProfileUpdate }) {
  if (path === '/dashboard') return <div key={view} className="dashboard-home-view-transition">{view === 'shopping' ? <ShoppingOverview /> : <OverviewPage user={user} />}</div>;
  if (path === '/dashboard/kyc') return <KycPageSourceMatch />;
  if (path === '/dashboard/settings') return <SettingsPageSourceMatch user={user} onProfileUpdate={onProfileUpdate} />;
  if (path === '/dashboard/membership') return <MembershipPageSourceMatch />;
  if (path === '/dashboard/connect-coinbase') return <CoinbaseConnectPageExact />;
  if (path === '/dashboard/deposit') return <DepositPageFull />;
  if (path === '/dashboard/withdraw') return <WithdrawPageSourceMatch />;
  if (path === '/dashboard/buy-crypto') return <BuyCryptoPageSourceMatch />;
  if (path === '/dashboard/subscribe') return <SubscribePageSourceMatch />;
  if (path === '/dashboard/plans') return <PlansPageSourceMatch />;
  if (path === '/dashboard/projects') return <ProjectsPageSourceMatch />;
  if (path === '/dashboard/orders') return <OrdersPageSourceMatch />;
  if (path === '/dashboard/notifications') return <NotificationsPage />;
  return <GenericAccountPage path={path} user={user} onProfileUpdate={onProfileUpdate} />;
}

function TransactionsPageSourceMatch() {
  const [search, setSearch] = useState('');
  const [type, setType] = useState('all');
  const [status, setStatus] = useState('all');
  const transactions = [];
  const visibleTransactions = transactions.filter((transaction) => (type === 'all' || transaction.type === type) && (status === 'all' || transaction.status === status) && `${transaction.title} ${transaction.id}`.toLowerCase().includes(search.toLowerCase()));
  return <section className="transactions-source-page"><header className="transactions-source-heading"><h1>Transactions</h1><p>A complete log of all deposits, withdrawals, investments, and profits on your account.</p></header><div className="transactions-source-toolbar"><label className="transactions-source-search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m21 21-4.3-4.3"/><circle cx="11" cy="11" r="8"/></svg><input type="search" placeholder="Search transactions..." value={search} onChange={(event) => setSearch(event.target.value)} aria-label="Search transactions"/></label><div className="transactions-source-type"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 20a1 1 0 0 0 .55.9l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .5-1.3l7.2-8A1 1 0 0 0 21 3H3a1 1 0 0 0-.7 1.7l7.2 8A2 2 0 0 1 10 14z"/></svg><select aria-label="Filter by transaction type" value={type} onChange={(event) => setType(event.target.value)}><option value="all">All Types</option><option value="deposit">Deposits</option><option value="withdrawal">Withdrawals</option><option value="investment">Investments</option><option value="profit">Profits</option><option value="transfer">Transfers</option></select></div><select className="transactions-source-status" aria-label="Filter by status" value={status} onChange={(event) => setStatus(event.target.value)}><option value="all">All Statuses</option><option value="pending">Pending</option><option value="approved">Approved</option><option value="rejected">Rejected</option><option value="failed">Failed</option></select></div><div className="transactions-source-count">{visibleTransactions.length} Transactions</div>{visibleTransactions.length === 0 ? <div className="transactions-source-empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg><p>No Transactions Found</p><span>Try adjusting your filters or make your first deposit.</span></div> : <div className="transactions-source-results"/>}</section>;
}

// eslint-disable-next-line no-unused-vars
function TransactionsPage() {
  const [search, setSearch] = useState('');
  const [type, setType] = useState('all');
  const [period, setPeriod] = useState('all');
  return <><PageHeading eyebrow="ACCOUNT ACTIVITY" title="Transactions" subtitle="A complete log of deposits, withdrawals, investments, and profits on your account." /><div className="transaction-toolbar"><label className="transaction-search"><span aria-hidden="true">⌕</span><input aria-label="Search transactions" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search transactions..." /></label><select aria-label="Transaction type" value={type} onChange={(event) => setType(event.target.value)}><option value="all">All types</option><option value="deposit">Deposits</option><option value="withdrawal">Withdrawals</option><option value="investment">Investments</option></select><select aria-label="Transaction period" value={period} onChange={(event) => setPeriod(event.target.value)}><option value="all">All time</option><option value="30">Last 30 days</option><option value="90">Last 90 days</option></select></div><Panel><EmptyState icon="◷" title="No Transactions Found" body="Try adjusting your filters or make your first deposit." link="/dashboard/deposit" linkText="Make a Deposit" /></Panel></>;
}

function ReferralsPageSourceMatch() {
  const [notice, setNotice] = useState('');
  const code = '7AQ97W9G';
  const link = `https://teslatestin.com/invest/signup?ref=${code}`;
  const shareText = 'Join Tesla Central and start investing!';
  const copy = async (value, label) => { try { await navigator.clipboard.writeText(value); setNotice(`${label} copied.`); } catch { setNotice('Could not access the clipboard.'); } };
  return <section className="referrals-source-page"><h1>Referral Program</h1><section className="referrals-source-share"><p className="referrals-source-label">Your Referral Code</p><div className="referrals-source-code-row"><strong>{code}</strong><button type="button" onClick={() => copy(code, 'Referral code')}>Copy</button></div><p className="referrals-source-label">Your Referral Link</p><div className="referrals-source-link-row"><code>{link}</code><button type="button" onClick={() => copy(link, 'Referral link')}>Copy Link</button></div><div className="referrals-source-social"><span>Share:</span><a className="whatsapp" href={`https://wa.me/?text=${encodeURIComponent(`${shareText} Sign up with my referral link: ${link}`)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a><a className="telegram" href={`https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(shareText)}`} target="_blank" rel="noopener noreferrer">Telegram</a><a className="twitter" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`${shareText} ${link}`)}`} target="_blank" rel="noopener noreferrer">Twitter</a></div>{notice && <p className="referrals-source-notice" role="status">{notice}</p>}</section><div className="referrals-source-stats">{[['Total Referrals','0','neutral'],['Rewarded','0','green'],['Total Earnings','$0','green']].map(([label,value,tone])=><article key={label}><p>{label}</p><strong className={tone}>{value}</strong></article>)}</div><section className="referrals-source-how"><h2>How It Works</h2><div>{[['1','Share Your Code','Send your referral code or link to friends and family.'],['2','They Sign Up',"When they register using your code, they're linked to your account."],['3','Earn $10 Bonus','Once they make their first deposit, you earn a $10 bonus instantly.']].map(([number,title,description])=><article key={number}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div></section><section className="referrals-source-list"><h2>Your Referrals</h2><p>No referrals yet. Share your code to get started!</p></section></section>;
}

// eslint-disable-next-line no-unused-vars
function ReferralPage({ user }) {
  const [notice, setNotice] = useState('');
  const referralCode = '';
  const referralLink = referralCode ? `${window.location.origin}/invest/signup?ref=${encodeURIComponent(referralCode)}` : '';
  const copy = async (value, label) => {
    if (!value) { setNotice('Referral links are not available until the referral service is enabled.'); return; }
    try { await navigator.clipboard.writeText(value); setNotice(`${label} copied.`); }
    catch { setNotice('Could not access the clipboard.'); }
  };
  return <><PageHeading eyebrow="INVITE & EARN" title="Referral Program" subtitle="Invite friends and see referral activity in one place." /><div className="referral-summary-grid">{[['Total Referrals', '0'], ['Rewarded', '0'], ['Total Earnings', 'AUD 0.00']].map(([label, value]) => <article className="dashboard-metric" key={label}><span>{label}</span><strong>{value}</strong></article>)}</div><Panel className="referral-share-panel"><p className="dashboard-kicker">SHARE YOUR CODE</p><h2>Invite someone to join</h2><p>Share your personal referral code or link with friends and family.</p><label>Your Referral Code<input readOnly value={referralCode} placeholder="Not available yet" /></label><button className="account-secondary" type="button" onClick={() => copy(referralCode, 'Referral code')}>Copy</button><label>Your Referral Link<input readOnly value={referralLink} placeholder="Not available yet" /></label><button className="account-secondary" type="button" onClick={() => copy(referralLink, 'Referral link')}>Copy Link</button>{notice && <p className="account-notice" role="status">{notice}</p>}<small>Signed in as {user?.email || 'your account'}</small></Panel><div className="referral-steps">{[['01', 'They Sign Up', 'When referral tracking is enabled, registrations through your link will be listed here.'], ['02', 'They Get Started', 'Eligible referral activity and rewards will be shown in your account.'], ['03', 'Track Progress', 'Your referral totals update here when the program is available.']].map(([number, heading, body]) => <article key={number}><b>{number}</b><h2>{heading}</h2><p>{body}</p></article>)}</div><Panel><EmptyState icon="♧" title="No Referrals Yet" body="Referral tracking is not enabled for this account yet." /></Panel></>;
}

function OverviewPage({ user }) {
  const actions = [
    ['Deposit', '/dashboard/deposit', 'M19 14l-7 7m0 0l-7-7m7 7V3'],
    ['Withdraw', '/dashboard/withdraw', 'M5 10l7-7m0 0l7 7m-7-7v18'],
    ['Buy Crypto', '/dashboard/buy-crypto', 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z'],
    ['Transactions', '/dashboard/transactions', 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'],
    ['Plans', '/dashboard/subscribe', 'M13 10V3L4 14h7v7l9-11h-7z'],
    ['Invest', '/dashboard/projects', 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z'],
    ['Shopping', '/shop', 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z'],
    ['Membership Card', '/dashboard/membership', 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z'],
    ['Connect Coinbase', '/dashboard/connect-coinbase', 'M13.5 2c-3.038 0-5.504 2.466-5.504 5.504 0 1.2.384 2.312 1.036 3.217L2 17.754V22h4.246l7.033-7.032A5.478 5.478 0 0016.496 16c.904 0 1.76-.218 2.517-.604L22 18.482V13.5C22 7.149 17.851 2 13.5 2z'],
    ['Referrals', '/dashboard/referrals', 'M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z'],
  ];
  return <>
    <LiveMarketTicker />
    <div className="dashboard-section-switcher mobile"><a className="active" href="/dashboard">Investment</a><a href="/shop">Shopping</a></div>
    <section className="dashboard-section dashboard-overview-section"><h2>Account Overview</h2><div className="dashboard-metrics" aria-label="Account overview">{[['Total Balance', 'AUD0.00', 'M21 12V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2h14a2 2 0 002-2v-5m-4 0h4M17 12a2 2 0 11-4 0 2 2 0 014 0z'], ['Total Profits', 'AUD0.00', 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6'], ['Total Invested', 'AUD0.00', 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z'], ['Active Plans', '0', 'M13 10V3L4 14h7v7l9-11h-7z']].map(([label, value, iconPath]) => <article className="dashboard-metric" key={label}><svg className="dashboard-metric-watermark" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d={iconPath} /></svg><span>{label}</span><strong>{value}</strong></article>)}</div></section>
    <nav className="dashboard-actions" aria-label="Account actions">{actions.map(([label, href, iconPath]) => <a href={href} key={label}><span className="dashboard-action-icon" aria-hidden="true">{label === 'Connect Coinbase' ? <svg viewBox="0 0 1024 1024" fill="none"><circle cx="512" cy="512" r="512" fill="currentColor" opacity=".3"/><path d="M512.147 692C413.028 692 332.147 611.12 332.147 512C332.147 412.88 413.028 332 512.147 332C601.028 332 675.028 396.16 690.547 480H870.947C854.147 298.08 700.147 156 512.147 156C314.947 156 156.147 314.8 156.147 512C156.147 709.2 314.947 868 512.147 868C700.147 868 854.147 725.92 870.947 544H690.547C675.028 627.84 601.028 692 512.147 692Z" fill="currentColor"/></svg> : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={iconPath} /></svg>}</span><span>{label}</span></a>)}</nav>
    <section className="dashboard-section"><h2>Active Plans</h2><Panel><EmptyState icon="⚡" title="No Active Plans" body="You don't have any active investment plans yet. Subscribe to a plan to start earning yields." link="/dashboard/subscribe" linkText="Subscribe to a Plan" /></Panel></section>
    <section className="dashboard-section"><h2>Project Investments</h2><Panel><EmptyState icon="◎" title="No Project Positions" body="You haven't invested in any projects yet. Browse open opportunities and secure your position." link="/dashboard/projects" linkText="Browse Projects" /></Panel></section>
    <section className="dashboard-section dashboard-recent-section"><h2>Recent Activity</h2><div className="account-panel dashboard-recent-panel"><div className="dashboard-recent-empty"><span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></span><h3>No Recent Activity</h3><p>Your transaction history will appear here.</p></div></div><div className="dashboard-recent-link"><a href="/dashboard/transactions">View All Transactions <span aria-hidden="true">&#8594;</span></a></div></section>
    <TradingViewChart />
  </>;
}

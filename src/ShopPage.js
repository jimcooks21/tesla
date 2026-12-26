import { useState } from 'react';
import './ShopPage.css';

function ShopHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <header className="shop-header"><nav className="shop-header-inner" aria-label="Shop navigation">
    <a className="shop-wordmark" href="/">Tesla <span>Inc</span></a>
    <div className={menuOpen ? 'shop-nav is-open' : 'shop-nav'}>
      <a href="#vehicles" onClick={() => setMenuOpen(false)}>Vehicles</a>
      <a href="#energy" onClick={() => setMenuOpen(false)}>Energy</a>
      <a href="/shop" onClick={() => setMenuOpen(false)}>Shop</a>
    </div>
    <div className="shop-account"><a href="/invest/login">Account</a><button type="button" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button></div>
  </nav></header>;
}

export default function ShopPage() {
  return <div className="shop-page">
    <ShopHeader />
    <main className="shop-main">
      <section className="shop-feature" id="vehicles">
        <div className="shop-feature-card">
          <div className="shop-feature-grid">
            <div className="shop-feature-copy"><h1>Full Self-Driving <span>(Supervised)</span></h1><p>Makes every drive easier. Subscribe for $99/mo.</p>
              <div className="shop-stats"><div><strong>7x</strong><span>Fewer Collisions</span></div><div><strong>10,693,539,757</strong><span>Miles Driven</span></div></div>
              <div className="shop-feature-actions"><a href="/dashboard">Schedule Demo</a><a href="#vehicles">Learn More</a></div>
            </div>
            <div className="shop-video-wrap"><video src="https://www.teslatestin.com/video/tesla.webm" autoPlay loop muted playsInline preload="metadata" aria-label="Tesla driving video"/><div className="shop-video-caption">I do my espresso while I'm driving.</div></div>
          </div>
        </div>
      </section>
      <div className="shop-categories"><nav aria-label="Shop categories"><a href="#vehicles">Vehicles</a><a href="#energy">Energy</a></nav></div>
      <section className="shop-future" id="energy"><div><h2>Experience the Future</h2><p>Premium products for a sustainable future.</p><div className="shop-future-actions"><a href="/invest/signup">Create Account</a><a href="/dashboard">Go to Dashboard</a></div></div></section>
    </main>
    <footer className="shop-footer"><nav aria-label="Footer navigation"><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/contact">Contact</a><a href="/careers">Careers</a></nav><p>© 2026 Tesla Inc. All rights reserved.</p></footer>
  </div>;
}

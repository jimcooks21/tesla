import { useState } from 'react';
import { authRequest } from './authApi';
import './LoginPage.css';
import './SignUpPage.css';

const countries = [
  "Afghanistan",
  "Albania",
  "Algeria",
  "Andorra",
  "Angola",
  "Antigua and Barbuda",
  "Argentina",
  "Armenia",
  "Australia",
  "Austria",
  "Azerbaijan",
  "Bahamas",
  "Bahrain",
  "Bangladesh",
  "Barbados",
  "Belarus",
  "Belgium",
  "Belize",
  "Benin",
  "Bhutan",
  "Bolivia",
  "Bosnia and Herzegovina",
  "Botswana",
  "Brazil",
  "Brunei",
  "Bulgaria",
  "Burkina Faso",
  "Burundi",
  "Cabo Verde",
  "Cambodia",
  "Cameroon",
  "Canada",
  "Central African Republic",
  "Chad",
  "Chile",
  "China",
  "Colombia",
  "Comoros",
  "Congo (Brazzaville)",
  "Congo (Kinshasa)",
  "Costa Rica",
  "Croatia",
  "Cuba",
  "Cyprus",
  "Czech Republic",
  "Denmark",
  "Djibouti",
  "Dominica",
  "Dominican Republic",
  "East Timor",
  "Ecuador",
  "Egypt",
  "El Salvador",
  "Equatorial Guinea",
  "Eritrea",
  "Estonia",
  "Eswatini",
  "Ethiopia",
  "Fiji",
  "Finland",
  "France",
  "Gabon",
  "Gambia",
  "Georgia",
  "Germany",
  "Ghana",
  "Greece",
  "Grenada",
  "Guatemala",
  "Guinea",
  "Guinea-Bissau",
  "Guyana",
  "Haiti",
  "Honduras",
  "Hungary",
  "Iceland",
  "India",
  "Indonesia",
  "Iran",
  "Iraq",
  "Ireland",
  "Israel",
  "Italy",
  "Ivory Coast",
  "Jamaica",
  "Japan",
  "Jordan",
  "Kazakhstan",
  "Kenya",
  "Kiribati",
  "Kosovo",
  "Kuwait",
  "Kyrgyzstan",
  "Laos",
  "Latvia",
  "Lebanon",
  "Lesotho",
  "Liberia",
  "Libya",
  "Liechtenstein",
  "Lithuania",
  "Luxembourg",
  "Madagascar",
  "Malawi",
  "Malaysia",
  "Maldives",
  "Mali",
  "Malta",
  "Marshall Islands",
  "Mauritania",
  "Mauritius",
  "Mexico",
  "Micronesia",
  "Moldova",
  "Monaco",
  "Mongolia",
  "Montenegro",
  "Morocco",
  "Mozambique",
  "Myanmar",
  "Namibia",
  "Nauru",
  "Nepal",
  "Netherlands",
  "New Zealand",
  "Nicaragua",
  "Niger",
  "Nigeria",
  "North Korea",
  "North Macedonia",
  "Norway",
  "Oman",
  "Pakistan",
  "Palau",
  "Palestine",
  "Panama",
  "Papua New Guinea",
  "Paraguay",
  "Peru",
  "Philippines",
  "Poland",
  "Portugal",
  "Qatar",
  "Romania",
  "Russia",
  "Rwanda",
  "Saint Kitts and Nevis",
  "Saint Lucia",
  "Saint Vincent and the Grenadines",
  "Samoa",
  "San Marino",
  "Sao Tome and Principe",
  "Saudi Arabia",
  "Senegal",
  "Serbia",
  "Seychelles",
  "Sierra Leone",
  "Singapore",
  "Slovakia",
  "Slovenia",
  "Solomon Islands",
  "Somalia",
  "South Africa",
  "South Korea",
  "South Sudan",
  "Spain",
  "Sri Lanka",
  "Sudan",
  "Suriname",
  "Sweden",
  "Switzerland",
  "Syria",
  "Taiwan",
  "Tajikistan",
  "Tanzania",
  "Thailand",
  "Togo",
  "Tonga",
  "Trinidad and Tobago",
  "Tunisia",
  "Turkey",
  "Turkmenistan",
  "Tuvalu",
  "Uganda",
  "Ukraine",
  "United Arab Emirates",
  "United Kingdom",
  "United States",
  "Uruguay",
  "Uzbekistan",
  "Vanuatu",
  "Vatican City",
  "Venezuela",
  "Vietnam",
  "Yemen",
  "Zambia",
  "Zimbabwe"
];
const currencies = ['USD', 'GBP', 'EUR', 'CAD', 'AUD', 'ZAR', 'INR', 'BRL', 'JPY', 'SGD', 'AED', 'CHF'];

function SignUpPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const submitSignup = async (event) => {
    event.preventDefault();
    if (submitting) return;
    const form = new FormData(event.currentTarget);
    const formEmail = String(form.get('email') || '').trim().toLowerCase();
    setSubmitting(true);
    setFormError('');
    try {
      await authRequest('signup', Object.fromEntries(form.entries()));
      try { sessionStorage.setItem('tesla-verification-email', formEmail); } catch { /* Storage may be unavailable. */ }
      window.location.assign(`/invest/verify-email?email=${encodeURIComponent(formEmail)}&purpose=signup`);
    } catch (error) {
      setFormError(error.message);
      setSubmitting(false);
    }
  };
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="login-site signup-site">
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

      <section className="login-main signup-main">
        <div className="login-glow" aria-hidden="true" />
        <div className="signup-content">
          <div className="login-brand-row"><a className="login-card-wordmark" href="/invest">Meta <span>Wealth</span></a></div>
          <div className="login-card signup-card">
            <div className="login-card-heading">
              <h1>Create your account</h1>
              <p>Start building your portfolio today</p>
            </div>
            <form className="login-form signup-form" onSubmit={submitSignup}>
              <div className="login-field">
                <label htmlFor="signup-email">Email Address</label>
                <input id="signup-email" name="email" type="email" autoComplete="email" placeholder="john.doe@example.com" required />
              </div>
              <div className="signup-grid">
                <div className="login-field"><label htmlFor="signup-first-name">First Name</label><input id="signup-first-name" name="firstName" type="text" autoComplete="given-name" placeholder="John" required /></div>
                <div className="login-field"><label htmlFor="signup-last-name">Last Name</label><input id="signup-last-name" name="lastName" type="text" autoComplete="family-name" placeholder="Doe" required /></div>
              </div>
              <div className="signup-grid">
                <div className="login-field"><label htmlFor="signup-gender">Gender</label><select id="signup-gender" name="gender" required defaultValue=""><option value="" disabled>Select</option><option value="male">Male</option><option value="female">Female</option><option value="other">Other</option></select></div>
                <div className="login-field"><label htmlFor="signup-dob">Date of Birth</label><input id="signup-dob" name="dateOfBirth" type="date" autoComplete="bday" required /></div>
              </div>
              <div className="signup-grid">
                <div className="login-field"><label htmlFor="signup-country">Country</label><select id="signup-country" name="country" required defaultValue=""><option value="" disabled>Select</option>{countries.map((country) => <option value={country} key={country}>{country}</option>)}</select></div>
                <div className="login-field"><label htmlFor="signup-currency">Currency</label><select id="signup-currency" name="currency" required defaultValue=""><option value="" disabled>Select</option>{currencies.map((currency) => <option value={currency} key={currency}>{currency}</option>)}</select></div>
              </div>
              <div className="signup-grid">
                <div className="login-field"><label htmlFor="signup-phone">Phone Number</label><input id="signup-phone" name="phone" type="tel" autoComplete="tel" placeholder="+1 (555) 000-0000" required /></div>
                <div className="login-field"><label htmlFor="signup-referral">Referral Code (optional)</label><input id="signup-referral" name="referralCode" type="text" maxLength="12" placeholder="e.g. MUSK3X7K" /></div>
              </div>
              <div className="login-field">
                <label htmlFor="signup-password">Password</label>
                <div className="login-password-wrap"><input id="signup-password" name="password" type={showPassword ? 'text' : 'password'} autoComplete="new-password" placeholder="Min. 8 characters" minLength="8" required /><button type="button" className="login-show-password" onClick={() => setShowPassword((visible) => !visible)}>{showPassword ? 'Hide' : 'Show'}</button></div>
              </div>
              {formError && <p className="auth-error" role="alert">{formError}</p>}
              <button className="login-submit signup-submit" type="submit" disabled={submitting}>{submitting && <span className="auth-spinner" aria-hidden="true" />}{submitting ? 'Sending Code…' : 'Continue'}</button>
            </form>
            <div className="login-divider"><span /><b>or</b><span /></div>
            <p className="login-create-account">Already have an account? <a href="/invest/login">Sign in</a></p>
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

export default SignUpPage;


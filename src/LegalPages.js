import { SiteFooter, SiteHeader } from './CompanyPages';
import './LegalPages.css';

const terms = [
  { id:'acceptance', title:'1. Acceptance of Terms', paragraphs:[
    'By accessing or using the Tesla Inc platform (the “Platform”), including any investment services, AI capital programs, or e-commerce features offered therein, you agree to be bound by these Terms of Service (“Terms”). If you do not agree to these Terms, you must not use the Platform.',
    'These Terms constitute a legally binding agreement between you and Tesla Inc (“we”, “us”, “our”). We reserve the right to modify these Terms at any time. Continued use of the Platform following notification of changes constitutes acceptance of the revised Terms.',
  ]},
  { id:'eligibility', title:'2. Eligibility', paragraphs:[
    'You must be at least 18 years of age to use the Platform. By registering an account, you represent and warrant that:',
    '(a) You are at least 18 years old; (b) You have the legal capacity to enter into a binding agreement; (c) Your use of the Platform does not violate any applicable law or regulation in your jurisdiction; (d) You are not located in a jurisdiction where the receipt of investment services is prohibited.',
    'We reserve the right to refuse service, close accounts, and remove content at our sole discretion.',
  ]},
  { id:'accounts', title:'3. Account Registration & Security', paragraphs:[
    'To access investment features, you must register an account and complete identity verification (KYC). You are responsible for:',
    '(a) Providing accurate, current, and complete information during registration; (b) Maintaining the confidentiality of your account credentials; (c) All activity that occurs under your account; (d) Notifying us immediately of any unauthorised access.',
    'We reserve the right to suspend or terminate accounts that we reasonably believe are being used fraudulently or in violation of these Terms.',
  ]},
  { id:'investment-services', title:'4. Investment Services', paragraphs:[
    '4.1 Nature of Services. The Platform provides structured access to private equity investment vehicles and AI-managed trading programs. These are speculative financial products and carry significant risk, including possible total loss of invested capital.',
    '4.2 Not Financial Advice. Nothing on the Platform constitutes personalised financial, investment, legal, or tax advice. You should seek independent professional advice before making any investment decision.',
    '4.3 Returns. All projected yields, target returns, and performance estimates are forward-looking statements and are not guaranteed. Past performance of any plan or project does not predict future results.',
    '4.4 Liquidity. Private market investments are illiquid. Your ability to withdraw capital is subject to the terms of each specific investment product, execution cycle, or project tranche.',
  ]},
  { id:'kyc', title:'5. Identity Verification (KYC)', paragraphs:[
    'In compliance with applicable anti-money laundering (AML) laws and know-your-customer (KYC) regulations, we are required to verify the identity of all investors before processing deposits or investments. You agree to:',
    '(a) Submit accurate identity documents upon request; (b) Complete liveness checks and any additional verification steps we deem necessary; (c) Notify us promptly of any changes to your personal information; (d) Acknowledge that failure to complete KYC will result in restrictions on your account.',
  ]},
  { id:'deposits', title:'6. Deposits, Withdrawals & Fees', paragraphs:[
    '6.1 Deposits. Minimum deposits and accepted payment methods are displayed on the Platform and are subject to change. All deposits are subject to KYC verification before being credited.',
    '6.2 Withdrawals. Withdrawal requests are processed within 1–5 business days to the original payment method used for deposit. Withdrawals are subject to any plan-specific lock-up periods or execution cycle requirements.',
    '6.3 Fees. Any applicable platform fees, management fees, or performance fees will be disclosed prior to investment activation. Tesla Inc reserves the right to update fee structures with reasonable notice.',
  ]},
  { id:'prohibited', title:'7. Prohibited Conduct', paragraphs:[
    'You agree not to:',
    '(a) Use the Platform for any unlawful purpose or in violation of these Terms; (b) Attempt to gain unauthorised access to any part of the Platform or its infrastructure; (c) Engage in market manipulation, wash trading, or any other fraudulent activity; (d) Submit false or misleading identity documents; (e) Use automated tools, scrapers, or bots to access the Platform without our written consent; (f) Circumvent any security, access control, or compliance measures on the Platform.',
  ]},
  { id:'intellectual-property', title:'8. Intellectual Property', paragraphs:[
    'All content on the Platform — including text, graphics, logos, software, and data — is the property of Tesla Inc or its licensors and is protected by applicable intellectual property laws. You are granted a limited, non-exclusive, non-transferable licence to access and use the Platform for its intended purpose. You may not reproduce, distribute, or create derivative works from any Platform content without our prior written consent.',
  ]},
  { id:'disclaimers', title:'9. Disclaimers & Limitation of Liability', paragraphs:[
    '9.1 The Platform is provided “as is” and “as available” without warranties of any kind, express or implied.',
    '9.2 To the maximum extent permitted by applicable law, Tesla Inc shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, loss of data, or loss of investment capital, arising from your use of the Platform.',
    '9.3 Our total aggregate liability to you for any claim arising out of or relating to these Terms shall not exceed the total fees paid by you to Tesla Inc in the twelve months preceding the claim.',
  ]},
  { id:'termination', title:'10. Termination', paragraphs:[
    'We may suspend or terminate your access to the Platform at any time, with or without cause, with or without notice, including if we reasonably believe you have violated these Terms. Upon termination, your right to use the Platform will immediately cease. Any outstanding investment positions, plan cycles, or withdrawal requests will be processed in accordance with the applicable product terms.',
  ]},
  { id:'governing-law', title:'11. Governing Law & Disputes', paragraphs:[
    'These Terms shall be governed by and construed in accordance with applicable financial services law. Any disputes arising out of or in connection with these Terms shall first be subject to good-faith negotiation. If unresolved, disputes shall be submitted to binding arbitration. Nothing in this clause prevents either party from seeking injunctive relief in a court of competent jurisdiction.',
  ]},
  { id:'contact', title:'12. Contact', paragraphs:['If you have questions about these Terms, please contact us at:'], email:'legal@tesla-inc.pro' },
];

const privacy = [
  { id:'overview', title:'1. Overview', paragraphs:[
    'Tesla Inc (“we”, “us”, “our”) is committed to protecting your personal data. This Privacy Policy explains what information we collect, how we use it, with whom we share it, and what rights you have in relation to it.',
    'This policy applies to all users of the Platform, including visitors, registered investors, and any other individuals who interact with our services. By using the Platform, you consent to the practices described in this policy.',
  ]},
  { id:'data-collected', title:'2. Information We Collect', paragraphs:[
    '2.1 Information You Provide',
    'Account registration: name, email address, date of birth, country of residence, phone number. Identity verification (KYC): government-issued ID documents, selfie/liveness check images, proof of address. Financial information: deposit amounts, payment method details, transaction history. Communications: messages sent via our support channels or contact form.',
    '2.2 Information We Collect Automatically',
    'Usage data: pages visited, features used, time spent on Platform. Device data: IP address, browser type, operating system, device identifiers. Session data: login timestamps, session duration, click patterns.',
    '2.3 Information from Third Parties',
    'Identity verification providers: verification results and fraud signals. Payment processors: transaction confirmation and status. Analytics providers: aggregated, anonymised usage metrics.',
  ]},
  { id:'legal-basis', title:'3. Legal Basis for Processing', paragraphs:[
    'We process your personal data on the following legal bases:',
    '(a) Contract performance — to provide the services you have signed up for, including account management, investment processing, and support; (b) Legal obligation — to comply with KYC/AML regulations, tax reporting requirements, and other applicable laws; (c) Legitimate interests — to improve our services, prevent fraud, and ensure platform security; (d) Consent — where you have explicitly opted in to specific activities such as marketing communications.',
  ]},
  { id:'how-we-use', title:'4. How We Use Your Information', paragraphs:[
    'We use your personal data to:',
    'Create and manage your investor account; verify your identity and comply with KYC/AML obligations; process deposits, withdrawals, and investment transactions; communicate with you about your account, investments, and platform updates; detect, investigate, and prevent fraudulent activity; improve Platform functionality, performance, and user experience; comply with our legal and regulatory obligations; respond to your support enquiries and communications.',
  ]},
  { id:'sharing', title:'5. Sharing Your Information', paragraphs:[
    'We do not sell your personal data. We share your information only in the following circumstances:',
    '5.1 Service Providers. We engage trusted third-party providers to support platform operations, including identity verification (KYC) providers; cloud infrastructure and hosting providers; email and communication services (ZeptoMail / Zoho); analytics and monitoring services; and image hosting (Cloudinary).',
    'All service providers are contractually required to process your data only on our instructions and in accordance with applicable data protection law.',
    '5.2 Legal Requirements. We may disclose your information if required to do so by law, court order, or regulatory authority, or where we believe disclosure is necessary to protect our legal rights or the safety of others.',
    '5.3 Business Transfers. In the event of a merger, acquisition, or sale of all or part of our business, your data may be transferred to the relevant party as part of that transaction.',
  ]},
  { id:'retention', title:'6. Data Retention', paragraphs:[
    'We retain your personal data for as long as your account is active and for as long as necessary to comply with our legal obligations. Specifically:',
    'Account and transaction data: retained for a minimum of 5 years following account closure to comply with AML regulations. KYC documents: retained for a minimum of 5 years following the end of the business relationship. Support communications: retained for 2 years. Usage and analytics data: retained in anonymised form indefinitely.',
    'Upon expiry of the relevant retention period, data is securely deleted or anonymised.',
  ]},
  { id:'security', title:'7. Security', paragraphs:[
    'We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, loss, or disclosure. These include:',
    'End-to-end encryption for data in transit (TLS); encrypted storage for sensitive data at rest; access controls limiting data access to authorised personnel; regular security reviews and penetration testing; incident response procedures.',
    'However, no system is completely secure. You are responsible for maintaining the confidentiality of your account credentials and for notifying us immediately if you suspect unauthorised access.',
  ]},
  { id:'your-rights', title:'8. Your Rights', paragraphs:[
    'Depending on your jurisdiction, you may have the following rights in relation to your personal data:',
    'Access: request a copy of the personal data we hold about you. Rectification: request correction of inaccurate or incomplete data. Erasure: request deletion of your data (subject to legal retention obligations). Restriction: request that we limit processing of your data in certain circumstances. Portability: receive your data in a structured, machine-readable format. Objection: object to processing based on legitimate interests. Withdraw consent: where processing is based on consent, withdraw it at any time.',
    'To exercise any of these rights, contact us at privacy@tesla-inc.pro. We will respond within 30 days.',
  ]},
  { id:'cookies', title:'9. Cookies', paragraphs:[
    'We use cookies and similar tracking technologies to maintain your session, remember your preferences, and gather analytics. You can control cookie settings through your browser preferences. Disabling cookies may affect the functionality of the Platform.',
    'We use the following categories of cookies: Essential — required for Platform operation and cannot be disabled; Analytics — help us understand how users interact with the Platform (anonymised); Functional — remember your preferences and settings.',
  ]},
  { id:'international', title:'10. International Transfers', paragraphs:[
    'We operate globally and your data may be transferred to, and processed in, countries other than your country of residence. Where we transfer data internationally, we ensure appropriate safeguards are in place, including standard contractual clauses or adequacy decisions recognised by applicable data protection authorities.',
  ]},
  { id:'children', title:'11. Children’s Privacy', paragraphs:[
    'The Platform is not directed at individuals under the age of 18. We do not knowingly collect personal data from children. If we become aware that we have collected data from a person under 18, we will delete that data promptly. If you believe we may have collected data from a child, please contact us at privacy@tesla-inc.pro.',
  ]},
  { id:'changes', title:'12. Changes to This Policy', paragraphs:[
    'We may update this Privacy Policy from time to time. We will notify you of material changes by posting the new policy on this page and updating the effective date. We encourage you to review this policy periodically.',
  ]},
  { id:'contact', title:'13. Contact', paragraphs:[
    'For privacy-related enquiries, data subject requests, or to raise a concern, contact our Data Privacy team at:',
  ], email:'privacy@tesla-inc.pro' },
];

const complianceSections = [
  { id:'kyc-policy', title:'KYC Policy', subsections:[
    ['Identity Verification','All registered users must submit a valid government-issued identity document (passport, national ID, or driver’s licence) and complete a liveness check before their account is approved for deposits and investments. Documents are verified by our KYC provider using automated and manual review processes.'],
    ['Proof of Address','Where required by risk assessment, users may be asked to submit a recent utility bill, bank statement, or official letter confirming their residential address. Documents must be dated within the last 90 days.'],
    ['Enhanced Due Diligence','Investors with high-value transactions, those in higher-risk jurisdictions, or Politically Exposed Persons (PEPs) are subject to enhanced due diligence, which may include source of funds verification and additional identity documentation.'],
    ['Ongoing Monitoring','KYC is not a one-time process. We conduct periodic re-verification of investor information and may request updated documents at any time to maintain compliance with applicable regulations.'],
  ]},
  { id:'aml-policy', title:'AML Policy', subsections:[
    ['Transaction Monitoring','All deposits, withdrawals, and investment transactions are monitored for indicators of money laundering, terrorist financing, or other financial crime. Automated rules and manual review are used in combination.'],
    ['Suspicious Activity Reporting','Where we identify activity that gives rise to suspicion of money laundering or terrorist financing, we are legally required to file a Suspicious Activity Report (SAR) with the relevant financial intelligence unit. We are prohibited by law from informing you if such a report has been filed.'],
    ['Cash and Anonymity Restrictions','We do not accept cash deposits. Anonymous payment methods and privacy coins are not accepted. All deposits must be traceable to a verified source.'],
    ['Sanctions Compliance','We screen all investors and transactions against applicable sanctions lists at onboarding and on an ongoing basis. Accounts associated with sanctioned individuals, entities, or jurisdictions will be blocked and reported.'],
  ]},
  { id:'risk-disclosures', title:'Risk Disclosures', alert:'Important: All investments involve risk. Do not invest money you cannot afford to lose. Past performance does not guarantee future results. These disclosures do not constitute financial advice.', subsections:[
    ['Capital Risk','All investments carry the risk of total or partial loss of invested capital. There is no guarantee that you will recover the amount you invest.'],
    ['Liquidity Risk','Private market investments are illiquid. You may not be able to exit your investment before the end of the applicable tranche or cycle period.'],
    ['Market Risk','AI trading strategies are exposed to market volatility. Returns from AI Plans depend on market conditions which cannot be predicted or guaranteed.'],
    ['Regulatory Risk','The regulatory environment for private market investments and algorithmic trading is evolving. Changes in regulation may affect the availability or structure of products on the Platform.'],
    ['Platform Risk','The Platform is operated by Musk Capital Inc, a private company. In the event of insolvency, business disruption, or technical failure, access to your investments may be temporarily or permanently affected.'],
    ['Concentration Risk','Investing in a limited number of projects or a single AI Plan concentrates your exposure. Diversification across multiple investments is strongly recommended.'],
  ]},
];
const pillars = [
  ['KYC Verification','All investors must complete identity verification before depositing or investing. We verify government-issued ID, proof of address, and conduct liveness checks.'],
  ['AML Framework','We monitor all transactions for suspicious activity and report to relevant authorities as required. Our AML programme is reviewed and updated regularly.'],
  ['Segregated Funds','Investor capital is held in accounts segregated from our operational funds, protecting your money in the event of company insolvency.'],
  ['Sanctions Screening','All investors and transactions are screened against international sanctions lists including OFAC, UN, EU, and HMT lists prior to activation.'],
  ['Investor Suitability','We assess investor suitability during onboarding to ensure products are appropriate for each investor’s profile and risk tolerance.'],
  ['Risk Disclosure','We maintain comprehensive risk disclosures for all investment products. Investors are required to confirm they understand the risks before investing.'],
];

function LegalArticle({ section }) {
  return <article id={section.id} className="legal-section">
    <h2>{section.title}</h2><span className="legal-rule" />
    {section.alert && <p className="legal-alert">{section.alert}</p>}
    {section.paragraphs?.map((paragraph,i)=><p key={i}>{paragraph}</p>)}
    {section.email&&<a className="legal-email" href={'mailto:'+section.email}>{section.email}</a>}
    {section.subsections?.map(([title,text])=><div className="legal-subsection" key={title}><h3>{title}</h3><p>{text}</p></div>)}
  </article>;
}

function DocumentPage({ title, date, sections }) {
  return <main className="login-site legal-site"><SiteHeader />
    <section className="legal-hero"><div className="legal-hero-grid" /><div className="legal-wrap"><span className="legal-kicker">Legal</span><h1>{title}</h1><p>{date}</p></div></section>
    <section className="legal-body"><div className="legal-wrap">
      <nav className="legal-contents" aria-label="Contents"><h2>Contents</h2><div>{sections.map(section=><a key={section.id} href={'#'+section.id}>{section.title}</a>)}</div></nav>
      <div className="legal-sections">{sections.map(section=><LegalArticle key={section.id} section={section} />)}</div>
      <p className="legal-copyright">© 2026 Tesla Inc. All rights reserved.</p>
    </div></section>
    <SiteFooter />
  </main>;
}

function CompliancePage() {
  const toc = [...complianceSections.map(s=>({id:s.id,title:s.title})),{id:'contact-compliance',title:'Contact Compliance'}];
  return <main className="login-site legal-site"><SiteHeader />
    <section className="legal-hero"><div className="legal-hero-grid" /><div className="legal-wrap"><span className="legal-kicker">Legal & Investor Protection</span><h1>Compliance Framework</h1><p>Our commitment to regulatory compliance, investor protection, and financial integrity.</p><span className="legal-date">Effective date: 1 April 2026</span></div></section>
    <section className="legal-body"><div className="legal-wrap">
      <div className="compliance-pillars"><div className="compliance-heading"><span className="legal-kicker">Our Standards</span><h2>Six Pillars of Compliance</h2></div><div className="pillar-grid">{pillars.map(([title,text],i)=><article key={title}><span>0{i+1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div>
      <nav className="legal-contents" aria-label="Contents"><h2>Contents</h2><div>{toc.map(section=><a key={section.id} href={'#'+section.id}>{section.title}</a>)}</div></nav>
      <div className="legal-sections">{complianceSections.map(section=><LegalArticle key={section.id} section={section} />)}
        <article id="contact-compliance" className="legal-section"><h2>Contact Compliance</h2><span className="legal-rule" /><p>For regulatory queries, legal notices, SAR-related communications, or investor protection concerns, contact our compliance team directly.</p><a className="legal-email" href="mailto:compliance@tesla-inc.pro">compliance@tesla-inc.pro</a></article>
      </div>
      <p className="legal-copyright">© 2026 Tesla Inc. All rights reserved.</p>
    </div></section>
    <SiteFooter />
  </main>;
}

export default function LegalPages({ path }) {
  if(path==='/privacy') return <DocumentPage title="Privacy Policy" date="Effective date: 1 April 2026 · Last updated: 1 April 2026" sections={privacy}/>;
  if(path==='/compliance') return <CompliancePage/>;
  return <DocumentPage title="Terms of Service" date="Effective date: 1 April 2026 · Last updated: 1 April 2026" sections={terms}/>;
}

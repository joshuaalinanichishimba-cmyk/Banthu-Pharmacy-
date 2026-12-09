import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, HeartHandshake, Mail, ShieldCheck } from 'lucide-react';
import { asset, photo } from '../lib/asset';
import { company } from '../data/company';
import { CTA, PageHero, SectionHead } from '../components/Layout';

export function About() {
  return <>
    <PageHero eyebrow="About Bantu Pharmacy" title="Healthcare with the community at heart." description="The people, purpose and values behind Bantu Pharmacy Limited." />
    <section className="section">
      <div className="wrap split split-media-right" data-reveal>
        <div className="split-copy">
          <span className="eyebrow">Our beginning</span>
          <h2>A pharmacy built for the people of Kitwe.</h2>
          <p className="lead">{company.about}</p>
          <p>{company.aim} We also support hospitals, clinics and other organisations through institutional supply.</p>
          <dl className="fact-row">
            <div><dt>Established</dt><dd>{company.established}</dd></div>
            <div><dt>Locations</dt><dd>3 in Kitwe</dd></div>
            <div><dt>Our promise</dt><dd className="serif">To Live Better.</dd></div>
          </dl>
        </div>
        <figure className="split-figure">
          <img {...photo('branch-wide')} alt="Bantu Pharmacy corner storefront in Kitwe" width="825" height="577" loading="lazy" />
        </figure>
      </div>
    </section>
    <section className="section tone-cream">
      <div className="wrap">
        <SectionHead label="What guides us" title="A clear purpose. A better future." />
        <div className="purpose-grid" data-reveal>
          <article><span className="eyebrow">Our mission</span><h3>Care that reaches further.</h3><p>{company.mission}</p></article>
          <article><span className="eyebrow">Our vision</span><h3>Excellence in healthcare supply.</h3><p>{company.vision}</p></article>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <SectionHead label="Our core values" title="The principles behind every interaction." />
        <ol className="values" data-reveal>
          {company.values.map((v) => <li key={v.name}><h3>{v.name}</h3><p>{v.detail}</p></li>)}
        </ol>
      </div>
    </section>
    <section className="section tone-cream">
      <div className="wrap split split-media-left" data-reveal>
        <figure className="split-figure">
          <img {...photo('store-exterior')} alt="Bantu Pharmacy shopfront with product signage" width="828" height="622" loading="lazy" />
        </figure>
        <div className="split-copy">
          <span className="eyebrow">Our people</span>
          <h2>Knowledge, care and a personal touch.</h2>
          <p>Our team includes pharmacists, pharmacy technicians and dedicated support staff. We work together to help individuals and families make informed choices about medicines and the products we supply.</p>
          <p>For specific medicine-related advice, please speak with a qualified pharmacy professional at the pharmacy.</p>
          <p className="serif-quote">“Trying our best to make your lives better.”</p>
        </div>
      </div>
    </section>
    <CTA title="Come and get to know us." description="Visit one of our Kitwe branches or contact us with a question about your healthcare product needs." label="Find our branches" to="/branches" />
  </>;
}

export function Services() {
  return <>
    <PageHero eyebrow="What we do" title="Pharmacy services, with people at the centre." description="Everyday healthcare access combined with practical guidance from pharmacy professionals." image={asset('/images/entrance-green.webp')} imageAlt="Entrance to a Bantu Pharmacy branch" />
    <section className="section">
      <div className="wrap">
        <SectionHead label="Pharmacy care" title="Support for everyday health needs." description="Our services help customers obtain appropriate products and understand how to use them." />
        <div className="service-layout" data-reveal>
          <article className="service-feature">
            <span className="eyebrow">01 · Service</span>
            <h3>Prescription dispensing</h3>
            <p>Bantu Pharmacy supplies prescription medicines. Our pharmacy team can explain medicine use according to the prescription and help customers understand their medication.</p>
            <p className="inline-note"><ShieldCheck size={19} aria-hidden="true" /> Please speak directly to a qualified pharmacy professional about medicine use and prescriptions.</p>
          </article>
          <article>
            <span className="eyebrow">02 · Service</span>
            <h3>Over-the-counter products</h3>
            <p>Enquire about common pharmacy products and everyday healthcare needs. Product availability can vary between branches.</p>
          </article>
          <article>
            <span className="eyebrow">03 · Service</span>
            <h3>Product and pharmacy guidance</h3>
            <p>Our pharmacists and technicians provide product information and practical assistance based on customer needs.</p>
          </article>
        </div>
      </div>
    </section>
    <section className="section tone-cream">
      <div className="wrap">
        <SectionHead label="How to get help" title="A straightforward way to access our services." />
        <ol className="steps" data-reveal>
          {[['Find your branch', 'Choose the most convenient Bantu Pharmacy location.'], ['Enquire or visit', 'Call or visit to discuss the product or service you need.'], ['Speak with our team', 'A suitable pharmacy professional will help with medicine-related questions.']].map(([title, desc]) => <li key={title}><h3>{title}</h3><p>{desc}</p></li>)}
        </ol>
        <p className="notice"><HeartHandshake size={21} aria-hidden="true" /> Information on this website is general and is not a substitute for advice, diagnosis or treatment by a qualified healthcare professional.</p>
      </div>
    </section>
    <CTA title="Need pharmacy assistance?" description="Contact Bantu Pharmacy or visit a branch to speak to the team." label="View our branches" to="/branches" />
  </>;
}

export function Community() {
  const items = [
    ['Community outreach programmes', 'Bringing basic health information closer to residents.'],
    ['Health fairs', 'Supporting opportunities for the public to ask questions and receive practical guidance.'],
    ['Educational seminars', 'Helping people understand medicines, hygiene and everyday healthcare.'],
    ['Health awareness initiatives', 'Raising awareness of common health concerns and the importance of genuine products.'],
    ['Local collaboration', 'Working with organisations and institutions to reach more people.'],
  ];
  return <>
    <PageHero eyebrow="Community involvement" title="Better health begins with community." description="Healthcare is about more than products. It is about people, access and understanding." />
    <section className="section">
      <div className="wrap split" data-reveal>
        <div className="split-copy">
          <span className="eyebrow">Beyond the counter</span>
          <h2>Working towards healthier communities.</h2>
          <p className="lead">Bantu Pharmacy takes part in initiatives that help people understand and protect their health in Kitwe and beyond.</p>
        </div>
        <ol className="values values-compact">
          {items.map(([name, description]) => <li key={name}><h3>{name}</h3><p>{description}</p></li>)}
        </ol>
      </div>
      <p className="wrap muted-note">Details of specific events will be published here once they have been confirmed.</p>
    </section>
    <CTA title="Interested in working together?" description="We welcome conversations about healthcare supply and opportunities to support our community." label="Get in touch" to="/contact" />
  </>;
}

function Legal({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children: React.ReactNode }) {
  return <>
    <PageHero eyebrow={eyebrow} title={title} description={description} />
    <section className="section"><div className="wrap prose">{children}</div></section>
  </>;
}

export function Privacy() {
  return <Legal eyebrow="Website information" title="Privacy information" description="How this website handles the information you choose to share.">
    <h2>Website information and external enquiries</h2>
    <p>This site provides information about Bantu Pharmacy Limited and lets you prepare enquiries that you can choose to send using your own email application or telephone. The website does not send forms to a Bantu Pharmacy server, maintain user accounts, or store submitted enquiries in a website database.</p>
    <h3>What information you provide</h3>
    <p>If you use an enquiry form, the details are used within your browser to prepare an email message. The message is not delivered until you review and send it in your email application. Once sent, handling of that communication depends on the email service you use and the business receiving it.</p>
    <h3>External services</h3>
    <p>Directions links may open Google Maps. The review links open Google, where reviews are written and published under Google's own terms. Email and telephone links open your device's chosen applications. These services have their own privacy practices.</p>
    <h3>Health information</h3>
    <p>Do not enter prescriptions, medical records, diagnoses or other sensitive health information into the general enquiry forms. Please speak directly to a qualified pharmacy professional instead.</p>
    <h3>Site operation</h3>
    <p>The website does not intentionally deploy analytics, advertising trackers or browser-storage-based enquiry retention. Hosting infrastructure may process technical request data necessary to serve pages and maintain security. A fuller operational privacy notice should be reviewed and approved by Bantu Pharmacy before public launch.</p>
    <h3>Questions</h3>
    <p>Contact <a href={`mailto:${company.email}`}>{company.email}</a> for questions about these website practices.</p>
  </Legal>;
}

export function Terms() {
  return <Legal eyebrow="Website information" title="Terms of use" description="Important information about using the Bantu Pharmacy Limited website.">
    <h2>General information</h2>
    <p>This site offers general information about Bantu Pharmacy Limited, its products, services and branches. Content may change and does not guarantee availability, pricing or suitability of any particular product.</p>
    <h3>Medical information</h3>
    <p>Information on this site is not a diagnosis, prescription or substitute for advice from a qualified healthcare professional. Always follow a valid prescription and seek appropriate professional advice.</p>
    <h3>Product enquiries and quotations</h3>
    <p>Preparing a quotation or product enquiry does not create a purchase order, guarantee supply or establish a contract. Any quotation or commercial terms must be confirmed directly by Bantu Pharmacy Limited.</p>
    <h3>External links</h3>
    <p>Links to external mapping, review, email and telephone applications are provided for convenience. Bantu Pharmacy does not control third-party services.</p>
    <h3>Content and photographs</h3>
    <p>Website photographs depict Bantu Pharmacy premises and related materials. Please do not reproduce the images or company branding without permission from the relevant rights holder.</p>
    <h3>Contact</h3>
    <p>For questions about these terms, contact <a href={`mailto:${company.email}`}>{company.email}</a>. These terms are a pre-launch draft and require management and appropriate legal review before public deployment.</p>
  </Legal>;
}

export function NotFound() {
  return <section className="section not-found"><div className="wrap">
    <span className="eyebrow">404 · Page not found</span>
    <h1>We couldn’t find that page.</h1>
    <p>The link may have changed, or the page may no longer exist.</p>
    <Link className="button button-solid" to="/">Back to home <ArrowUpRight size={16} aria-hidden="true" /></Link>
  </div></section>;
}

export function Supplier() {
  return <>
    <PageHero eyebrow="Work with us" title="Supplier enquiries." description="We welcome introductions from pharmaceutical manufacturers, distributors and authorised suppliers." />
    <section className="section">
      <div className="wrap form-split">
        <div className="split-copy" data-reveal>
          <span className="eyebrow">Business partnerships</span>
          <h2>Let’s explore the possibilities.</h2>
          <p className="lead">Bantu Pharmacy Limited is open to hearing from manufacturers, distributors and authorised suppliers seeking to introduce their products.</p>
          <p>To begin a discussion, please share your current catalogue, product availability and commercial terms.</p>
          <ul className="check-list">
            <li><Check size={18} aria-hidden="true" /> Company and contact details</li>
            <li><Check size={18} aria-hidden="true" /> Product categories and availability</li>
            <li><Check size={18} aria-hidden="true" /> Relevant commercial terms</li>
          </ul>
        </div>
        <div className="form-card">
          <span className="eyebrow">Introduce your business</span>
          <h3>Prepare an enquiry</h3>
          <SupplierEmail />
        </div>
      </div>
    </section>
    <CTA title="Looking for institutional supply instead?" description="If you are purchasing on behalf of an organisation, use the dedicated quotation enquiry." label="Request a quotation" to="/institutional-supply" />
  </>;
}

function SupplierEmail() {
  return <form className="form" onSubmit={(e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get('name') || '').trim(), contact = String(form.get('contact') || '').trim(), details = String(form.get('details') || '').trim();
    if (!name || !contact || !details) return;
    const body = `Supplier enquiry\n\nCompany: ${name}\nContact: ${contact}\nProducts and commercial terms: ${details}\n\nI will attach our catalogue in my email application.`;
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent('Supplier enquiry - ' + name)}&body=${encodeURIComponent(body)}`;
  }}>
    <label>Company name <span aria-hidden="true">*</span><input name="name" required maxLength={120} autoComplete="organization" placeholder="Registered company name" /></label>
    <label>Business email or telephone <span aria-hidden="true">*</span><input name="contact" required maxLength={120} placeholder="Your preferred contact" /></label>
    <label>Products and commercial terms <span aria-hidden="true">*</span><textarea name="details" required rows={5} maxLength={4000} placeholder="Outline the product categories, availability and commercial terms" /></label>
    <p className="form-helper"><Mail size={16} aria-hidden="true" /> Your email application opens with a prepared message. Nothing is sent until you review it and send it yourself.</p>
    <button className="button button-solid full" type="submit">Prepare supplier email <Mail size={17} aria-hidden="true" /></button>
  </form>;
}

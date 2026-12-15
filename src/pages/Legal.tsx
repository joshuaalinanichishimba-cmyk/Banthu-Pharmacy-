import { company } from '../data/company';
import { PageHero } from '../components/ui';

export function Privacy() {
  return <><PageHero eyebrow="Website information" title="Privacy information" lead="How this website handles the information you choose to share." />
    <section className="section"><div className="wrap narrow prose">
      <h2>Website information and enquiries</h2><p>This site provides information about Bantu Pharmacy Limited and lets you prepare enquiries that you choose to send using your own email application, telephone or messaging app. The website does not send forms to a Bantu Pharmacy server, does not have user accounts and does not store your enquiries in a database.</p>
      <h3>What information you provide</h3><p>If you use an enquiry or quotation form, your details are used only within your browser to prepare a message. The message is not delivered until you review and send it yourself. Once sent, handling of that communication depends on the service you used and on Bantu Pharmacy as the recipient.</p>
      <h3>Location</h3><p>The website does not request access to your device location.</p>
      <h3>External services</h3><p>Directions and review links open Google Maps or Google. Email, telephone and messaging links open your device's own applications. These services have their own privacy practices. A Google rating summary may be displayed with its date; no data about you is sent to Google to show it.</p>
      <h3>Health information</h3><p>Please do not enter prescriptions, medical records, diagnoses or other sensitive health information into website forms. Speak directly to a qualified pharmacy professional instead.</p>
      <h3>Site operation</h3><p>The website does not use analytics, advertising trackers or cookies for tracking. Your browser may keep a small technical note for a few seconds if a page needs to reload after a website update. Hosting infrastructure may process technical request data necessary to serve pages and keep the site secure. A fuller operational privacy notice should be reviewed and approved by Bantu Pharmacy management.</p>
      <h3>Questions</h3><p>Contact <a href={`mailto:${company.email}`}>{company.email}</a>.</p>
    </div></section></>;
}
export function Terms() {
  return <><PageHero eyebrow="Website information" title="Terms of use" lead="Important information about using the Bantu Pharmacy Limited website." />
    <section className="section"><div className="wrap narrow prose">
      <h2>General information</h2><p>This site offers general information about Bantu Pharmacy Limited, its products, services and branches. Content may change and does not guarantee the availability, pricing or suitability of any particular product.</p>
      <h3>Medical information</h3><p>Information on this site is not a diagnosis, prescription or substitute for advice from a qualified healthcare professional. Always follow a valid prescription and seek appropriate professional advice.</p>
      <h3>Product enquiries and quotations</h3><p>Preparing a quotation request or product enquiry does not create a purchase order, guarantee supply or establish a contract. Any quotation or commercial terms must be confirmed directly by Bantu Pharmacy Limited.</p>
      <h3>Opening hours and ratings</h3><p>Opening status is calculated from published hours and may not reflect public holidays or unexpected closures. Google ratings are shown with the date they were checked and belong to the specific Google listing named.</p>
      <h3>External links</h3><p>Links to mapping, email, telephone and review services are provided for convenience. Bantu Pharmacy does not control third-party services.</p>
      <h3>Content and photographs</h3><p>Photographs depict Bantu Pharmacy premises. Please do not reproduce the images or company branding without permission.</p>
      <h3>Contact</h3><p>For questions about these terms, contact <a href={`mailto:${company.email}`}>{company.email}</a>. These terms require management and appropriate legal review.</p>
    </div></section></>;
}

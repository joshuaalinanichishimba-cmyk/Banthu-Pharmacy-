import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Production address used for canonical links, so previews and mirrors point search engines at one site. */
const SITE_URL = ((import.meta.env.VITE_SITE_URL as string | undefined) || 'https://banthu-pharmacy-website.vercel.app').replace(/\/$/, '');

const info: Record<string, [string, string]> = {
  '/': ['Bantu Pharmacy Limited | Pharmacy in Kitwe, Zambia', 'Bantu Pharmacy Limited in Kitwe, Zambia: pharmaceutical, cosmetic and agro-veterinary products, professional pharmacy services and institutional supply.'],
  '/about': ['About Us | Bantu Pharmacy Limited, Kitwe', 'Learn about Bantu Pharmacy Limited, established in Kitwe in 2021: our mission, vision, values and team.'],
  '/products': ['Products | Bantu Pharmacy Limited, Kitwe', 'Pharmaceuticals, surgical products, cosmetics and personal care, and agro-veterinary products from Bantu Pharmacy in Kitwe.'],
  '/services': ['Pharmacy Services in Kitwe | Bantu Pharmacy Limited', 'Prescription dispensing, over-the-counter products and professional pharmacy guidance at Bantu Pharmacy, Kitwe.'],
  '/institutional-supply': ['Institutional Pharmaceutical Supply in Zambia | Bantu Pharmacy', 'Prepare a quotation enquiry for pharmaceutical and related supplies for hospitals, clinics, NGOs and businesses in Zambia.'],
  '/supplier-enquiries': ['Supplier Enquiries | Bantu Pharmacy Limited', 'Information for pharmaceutical manufacturers, distributors and authorised suppliers interested in working with Bantu Pharmacy.'],
  '/branches': ['Our Branches in Kitwe | Bantu Pharmacy Limited', 'Bantu Pharmacy branch addresses, opening hours and directions on Zambia Way and Obote Avenue, Kitwe.'],
  '/community': ['Community Involvement | Bantu Pharmacy Limited', 'How Bantu Pharmacy supports community health awareness and outreach in Kitwe.'],
  '/faq': ['Frequently Asked Questions | Bantu Pharmacy Limited', 'Answers about Bantu Pharmacy branches, opening hours, products, prescriptions and quotations.'],
  '/contact': ['Contact Us | Bantu Pharmacy Limited, Kitwe', 'Contact Bantu Pharmacy Limited by telephone or email for product, Smart Care, institutional and supplier enquiries.'],
  '/privacy': ['Privacy Information | Bantu Pharmacy Limited', 'How the Bantu Pharmacy website handles information and external links.'],
  '/terms': ['Website Terms | Bantu Pharmacy Limited', 'Important information about the use of the Bantu Pharmacy Limited website.'],
};

function setMeta(selector: string, attr: string, value: string) {
  document.querySelector(selector)?.setAttribute(attr, value);
}

export function Seo() {
  const { pathname: rawPath } = useLocation();
  // GitHub Pages serves /branches as /branches/ after a refresh; treat both as the same page.
  const pathname = rawPath.length > 1 ? rawPath.replace(/\/+$/, '') : rawPath;
  useEffect(() => {
    const known = info[pathname];
    const [title, description] = known || ['Page not found | Bantu Pharmacy Limited', 'The page you requested could not be found.'];
    document.title = title;
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    const url = `${SITE_URL}${pathname === '/' ? '/' : pathname}`;
    setMeta('link[rel="canonical"]', 'href', url);
    setMeta('meta[property="og:url"]', 'content', url);
  }, [pathname]);
  return null;
}

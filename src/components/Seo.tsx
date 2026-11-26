import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
const info: Record<string,[string,string]> = {
  '/':['Bantu Pharmacy Limited | To Live Better','Bantu Pharmacy Limited in Kitwe, Zambia. Explore pharmacy services, product categories, branches and institutional healthcare supply.'],
  '/about':['About Us | Bantu Pharmacy Limited','Learn about Bantu Pharmacy Limited, established in Kitwe in 2021, our mission, vision and values.'],
  '/products':['Products | Bantu Pharmacy Limited','Explore pharmaceuticals, surgical products, personal care and agro-veterinary product categories in Kitwe.'],
  '/services':['Pharmacy Services | Bantu Pharmacy Limited','Discover prescription dispensing and pharmaceutical guidance available through Bantu Pharmacy.'],
  '/institutional-supply':['Institutional Supply | Bantu Pharmacy Limited','Prepare an institutional healthcare supply quotation enquiry for Bantu Pharmacy Limited in Zambia.'],
  '/supplier-enquiries':['Supplier Enquiries | Bantu Pharmacy Limited','Information for pharmaceutical manufacturers, distributors and suppliers interested in working with Bantu Pharmacy.'],
  '/branches':['Our Branches | Bantu Pharmacy Limited','Find Bantu Pharmacy branch addresses in Kitwe, including Zambia Way and Edinburgh, Obote Avenue.'],
  '/community':['Community Involvement | Bantu Pharmacy Limited','Read about Bantu Pharmacy community outreach and health awareness activities.'],
  '/faq':['Frequently Asked Questions | Bantu Pharmacy Limited','Find answers to questions about branches, pharmacy opening hours, products and quotations.'],
  '/contact':['Contact Us | Bantu Pharmacy Limited','Contact Bantu Pharmacy Limited for product, institutional, supplier and general enquiries in Kitwe.'],
  '/privacy':['Privacy Information | Bantu Pharmacy Limited','Information about how the Bantu Pharmacy website works and its external contact links.'],
  '/terms':['Website Terms | Bantu Pharmacy Limited','Important information about the use of the Bantu Pharmacy Limited website.'],
};
export function Seo(){const {pathname}=useLocation(); useEffect(()=>{const [title,description]=info[pathname]||['Page not found | Bantu Pharmacy Limited',''];document.title=title;const el=document.querySelector('meta[name="description"]');el?.setAttribute('content',description);},[pathname]);return null;}

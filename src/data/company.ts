import { asset } from '../lib/asset';
const GOOGLE_PLACE_ID = 'ChIJZ52I8JnpbBkR4B8R6xrOvzc';
export const company = {
  name: 'Bantu Pharmacy Limited',
  tagline: 'To Live Better',
  established: 2021,
  city: 'Kitwe',
  province: 'Copperbelt Province',
  country: 'Zambia',
  email: 'bantupharmacy@gmail.com',
  smartCarePhones: ['+260 975 447 770', '+260 968 282 666'],
  smartCarePhoneLinks: ['+260975447770', '+260968282666'],
  smartCareEmail: 'bantupharmacy.smartcare@gmail.com',
  institutionalPhone: '+260 96 929 5766',
  institutionalPhoneLink: '+260969295766',
  logo: asset('/images/branding/bantu-official-logo.png'),
  /** Same official logo, resized to display size for page weight (design unchanged). */
  logoSmall: asset('/images/branding/bantu-official-logo-360.webp'),
  mission: 'To provide Zambians with genuine, quality-assured, distinctive and affordable healthcare products, and to improve access to healthcare for individuals, families and institutions across the country.',
  vision: 'To become a leading healthcare products supplier nationwide, recognised for the quality of our products and the professionalism of our service.',
  aim: 'To make accessible, reliable and affordable pharmaceutical care available to our community, and to build a trusted name in healthcare supply across Zambia.',
  about: 'Established in Kitwe in 2021, Bantu Pharmacy Limited serves individuals, families and institutions through retail pharmacy services, importing and healthcare product supply.',
  values: [
    { name: 'Integrity', detail: 'We act honestly and ethically in every transaction, and we stand behind the products we supply.' },
    { name: 'Customer focus', detail: 'We listen to our customers and institutions, and respond with professional advice and care.' },
    { name: 'Quality', detail: 'We supply genuine, quality-assured products and do not compromise on standards.' },
    { name: 'Innovation', detail: 'We look for better ways to serve our community and improve access to healthcare.' },
    { name: 'Community', detail: 'We invest in the wellbeing of people in Kitwe and the wider Copperbelt.' },
  ],
  contactConfirmed: true,
  whatsappNumber: null as string | null,
  /** Verified Google Business Profile: "Bantu Pharmacy", Shop 5, Zambia Way (address, phone and hours match). */
  google: {
    placeId: GOOGLE_PLACE_ID,
    listingName: 'Bantu Pharmacy',
    branchId: 'shop-5',
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=Bantu%20Pharmacy&query_place_id=${GOOGLE_PLACE_ID}`,
    reviewsUrl: `https://search.google.com/local/reviews?placeid=${GOOGLE_PLACE_ID}`,
    writeReviewUrl: `https://search.google.com/local/writereview?placeid=${GOOGLE_PLACE_ID}`,
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=Bantu%20Pharmacy&destination_place_id=${GOOGLE_PLACE_ID}`,
  },
  social: [] as Array<{ label: string; url: string }>,
};
export type WeekdayHours = { open: string; close: string } | null;
export type Branch = {
  id: string;
  name: string;
  address: string;
  phone: string | null;
  phoneLink: string | null;
  photo: string | null;
  hours: Record<number, WeekdayHours> | null;
  note?: string;
};
export const branches: Branch[] = [
  { id: 'shop-1', name: 'Shop 1', address: 'Plot 19, Zambia Way, near the Post Office, Kitwe, Copperbelt Province, Zambia', phone: null, phoneLink: null, photo: null, hours: null, note: 'Please contact our team for current opening hours and branch enquiries.' },
  { id: 'shop-5', name: 'Shop 5', address: 'Shop 5, Plot 19, Zambia Way, near the Post Office, Kitwe 50100, Copperbelt Province, Zambia', phone: '+260 77 909 6020', phoneLink: '+260779096020', photo: asset('/images/branch-front.webp'), hours: { 0: { open: '09:00', close: '12:00' }, 1: { open: '08:00', close: '18:00' }, 2: { open: '08:00', close: '18:00' }, 3: { open: '08:00', close: '18:00' }, 4: { open: '08:00', close: '18:00' }, 5: { open: '08:00', close: '18:00' }, 6: { open: '09:00', close: '16:00' } } },
  { id: 'shop-20', name: 'Shop 20', address: 'Shop 20, Edinburgh Hotel, Obote Avenue, Kitwe, Copperbelt Province, Zambia', phone: null, phoneLink: null, photo: null, hours: null, note: 'Please contact our team for current opening hours and branch enquiries.' },
];
export const categories = [
  { id: 'pharmaceuticals', name: 'Pharmaceuticals', short: 'Prescription and over-the-counter medicines.', description: 'Enquire about prescription and over-the-counter medicines at our pharmacy. Product availability varies by location.', num: '01' },
  { id: 'surgical', name: 'Surgical products', short: 'Medical and surgical supply categories.', description: 'Surgical products and medical supplies for institutions and other customers. Ask about specific requirements.', num: '02' },
  { id: 'cosmetics', name: 'Cosmetics & personal care', short: 'Everyday care, cosmetics and related products.', description: 'Explore the categories of cosmetics and personal-care items offered at Bantu Pharmacy.', num: '03' },
  { id: 'agro', name: 'Agro-veterinary', short: 'Agricultural and animal-care products.', description: 'Agricultural and veterinary product categories for individual and institutional customers.', num: '04' },
];
export const faqs = [
  { q: 'Where is Bantu Pharmacy located?', a: 'We have three locations in Kitwe: Shop 1 and Shop 5 at Plot 19, Zambia Way, near the Post Office, and Shop 20 at the Edinburgh Hotel on Obote Avenue. Visit Our Branches for addresses and directions.' },
  { q: 'What are the opening hours?', a: 'The published hours for Shop 5 are Monday to Friday 08:00–18:00, Saturday 09:00–16:00, and Sunday 09:00–12:00. Hours for other locations still need confirmation. Holiday hours may differ.' },
  { q: 'How do I check product availability?', a: 'Contact the pharmacy using the published number or business email and describe the product you need. Availability is not shown live on this website.' },
  { q: 'Do you supply hospitals and clinics?', a: 'Yes. Bantu Pharmacy welcomes institutional enquiries from hospitals, clinics, NGOs, businesses and other organisations. Use the Request a Quote form to prepare your enquiry.' },
  { q: 'How can I enquire about prescription medicines?', a: 'Visit the pharmacy or contact staff to ask about product availability. A qualified pharmacy professional will advise on prescriptions and medicine use.' },
  { q: 'How do suppliers contact the company?', a: 'Manufacturers, distributors and authorised suppliers can send their catalogue, product availability and commercial terms to bantupharmacy@gmail.com.' },
  { q: 'Can I order medicines directly online?', a: 'The website currently provides information and enquiry options only. It does not process online medicine orders or payments.' },
];

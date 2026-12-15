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
  logo: '/images/branding/bantu-official-logo.png',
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
  secondaryLine: 'Trying Our Best to Make Your Lives Better.',
  contactConfirmed: true,
  whatsappNumber: null as string | null,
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
  { id: 'shop-1', name: 'Shop 1', address: 'Plot 19, Zambia Way, near the Post Office, Kitwe, Copperbelt Province, Zambia', phone: null, phoneLink: null, photo: null, hours: null, note: 'Branch-specific telephone and opening times awaiting confirmation.' },
  { id: 'shop-5', name: 'Shop 5', address: 'Shop 5, Plot 19, Zambia Way, near the Post Office, Kitwe 50100, Copperbelt Province, Zambia', phone: '+260 77 909 6020', phoneLink: '+260779096020', photo: '/images/branch-front.webp', hours: { 0: { open: '09:00', close: '12:00' }, 1: { open: '08:00', close: '18:00' }, 2: { open: '08:00', close: '18:00' }, 3: { open: '08:00', close: '18:00' }, 4: { open: '08:00', close: '18:00' }, 5: { open: '08:00', close: '18:00' }, 6: { open: '09:00', close: '16:00' } } },
  { id: 'shop-20', name: 'Shop 20', address: 'Shop 20, Edinburgh Hotel, Obote Avenue, Kitwe, Copperbelt Province, Zambia', phone: null, phoneLink: null, photo: null, hours: null, note: 'Branch-specific telephone and opening times awaiting confirmation.' },
];
export const categories = [
  { id: 'pharmaceuticals', name: 'Pharmaceuticals', short: 'Prescription and over-the-counter medicines.', description: 'Enquire about prescription and over-the-counter medicines at our pharmacy. Product availability varies by location.', num: '01' },
  { id: 'surgical', name: 'Surgical products', short: 'Medical and surgical supply categories.', description: 'Surgical products and medical supplies for institutions and other customers. Ask about specific requirements.', num: '02' },
  { id: 'cosmetics', name: 'Cosmetics & personal care', short: 'Everyday care, cosmetics and related products.', description: 'Explore the categories of cosmetics and personal-care items offered at Bantu Pharmacy.', num: '03' },
  { id: 'agro', name: 'Agro-veterinary', short: 'Agricultural and animal-care products.', description: 'Agricultural and veterinary product categories for individual and institutional customers.', num: '04' },
];
export const faqs = [
  { q: 'Where is Bantu Pharmacy located?', a: 'Our company profile lists Shop 1 and Shop 5 at Plot 19, Zambia Way, near the Post Office, and Shop 20 on Obote Avenue, Edinburgh, Kitwe. Visit Our Branches for details.' },
  { q: 'What are the opening hours?', a: 'The published hours for Shop 5 are Monday to Friday 08:00–18:00, Saturday 09:00–16:00, and Sunday 09:00–12:00. Hours for other locations still need confirmation. Holiday hours may differ.' },
  { q: 'How do I check product availability?', a: 'Contact the pharmacy using the published number or business email and describe the product you need. Availability is not shown live on this website.' },
  { q: 'Do you supply hospitals and clinics?', a: 'Yes. Bantu Pharmacy welcomes institutional enquiries from hospitals, clinics, NGOs, businesses and other organisations. Use the Request a Quote form to prepare your enquiry.' },
  { q: 'How can I enquire about prescription medicines?', a: 'Visit the pharmacy or contact staff to ask about product availability. A qualified pharmacy professional will advise on prescriptions and medicine use.' },
  { q: 'How do suppliers contact the company?', a: 'Manufacturers, distributors and authorised suppliers can send their catalogue, product availability and commercial terms to bantupharmacy@gmail.com.' },
  { q: 'Can I order medicines directly online?', a: 'The website currently provides information and enquiry options only. It does not process online medicine orders or payments.' },
];

/** Smart Care: only details already published by Bantu Pharmacy. */
export const smartCare = {
  summary: 'Quick, efficient and convenient access to the pharmacy team. Call or email to ask about products or services.',
  prescriptionNote: 'For prescription medicines, please have your prescription ready when you contact the team.',
  areas: ['Medicines', 'Cosmetics', 'Agro-veterinary'],
  hoursNote: 'Smart Care operating hours have not yet been published. If a call is not answered, please email or try again during branch opening hours.',
};

export const services = [
  { id: 'dispensing', name: 'Prescription dispensing', short: 'Prescription medicines, with our pharmacy professionals explaining use according to the prescription.', detail: 'Bantu Pharmacy supplies prescription medicines. Our pharmacy team can explain medicine use according to the prescription and help customers understand their medication.' },
  { id: 'otc', name: 'Over-the-counter products', short: 'Everyday healthcare needs and the product options available at our branches.', detail: 'Enquire about common pharmacy products and everyday healthcare needs. Product availability can vary between branches.' },
  { id: 'guidance', name: 'Product and pharmacy guidance', short: 'Practical assistance from our pharmacists and pharmacy technicians.', detail: 'Our pharmacists and technicians provide product information and practical assistance based on customer needs.' },
  { id: 'institutional', name: 'Importing and institutional supply', short: 'Supply enquiries from hospitals, clinics, NGOs, businesses and institutions.', detail: 'Through importing and institutional supply, Bantu Pharmacy Limited welcomes enquiries for pharmaceutical, surgical, cosmetic, agro-veterinary and related healthcare products.' },
];

export const faqGroups: Record<string, string> = {
  'Where is Bantu Pharmacy located?': 'Branches & hours',
  'What are the opening hours?': 'Branches & hours',
  'How do I check product availability?': 'Products & medicines',
  'How can I enquire about prescription medicines?': 'Products & medicines',
  'Can I order medicines directly online?': 'Products & medicines',
  'Do you supply hospitals and clinics?': 'Organisations & suppliers',
  'How do suppliers contact the company?': 'Organisations & suppliers',
  'What is Smart Care?': 'Smart Care',
};
faqs.splice(3, 0, { q: 'What is Smart Care?', a: 'Smart Care is Bantu Pharmacy\'s convenient way to reach the pharmacy team by telephone (+260 975 447 770 or +260 968 282 666) or email (bantupharmacy.smartcare@gmail.com) to ask about medicines, cosmetics, agro-veterinary products and services. Please have your prescription ready for prescription medicines.' });

/** Primary customer branch used for quick actions (the only branch with a published phone and hours). */
export const primaryBranch = branches.find((b) => b.id === 'shop-5')!;

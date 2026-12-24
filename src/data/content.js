export const CONTACT = {
  phone: '+1 (416) 579-9541',
  phoneHref: 'tel:+14165799541',
  whatsappHref: 'https://wa.me/14165799541',
  email: 'info@ihomestay.ca',
  emailAlt: 'info@ihomestaycanada.com',
  address: '421 Eglinton Ave W Suite #8, Toronto, ON M5N 1A4',
  hubUrl: 'app.ihomehub.ca',
  studentsServed: '+2,700',
};

export const SOCIAL_LINKS = [
  { label: 'Facebook', short: 'FB', href: 'https://www.facebook.com/ihomestaycanada/' },
  { label: 'Instagram', short: 'IG', href: 'https://www.instagram.com/ihomestay.ca/' },
  { label: 'TikTok', short: 'TK', href: 'https://www.tiktok.com/@ihomestayca' },
  { label: 'LinkedIn', short: 'IN', href: 'https://www.linkedin.com/company/ihomestay' },
];

export const ACCOMMODATION_PROGRAMS = [
  {
    id: 'homestay',
    num: '01',
    title: 'Homestay',
    tag: 'Inmersión cultural',
    desc: 'Conectamos estudiantes internacionales con familias anfitrionas acogedoras y verificadas en persona. Incluye habitación amoblada, comidas caseras y práctica diaria del idioma.',
    href: 'https://ihomestay.ca/homestay/',
    flow: 'student',
    cta: 'Apply for Homestay',
    img: '/images/dinner-table.jpg',
  },
  {
    id: 'coliving',
    num: '02',
    title: 'Co-Living',
    tag: 'Independencia & comunidad',
    desc: 'Espacios residenciales modernos compartidos con otros estudiantes internacionales, ubicados cerca del transporte público y equipados con servicios incluidos.',
    href: 'https://ihomestay.ca/co-living/',
    flow: 'student',
    cta: 'Explore Co-Living',
    img: '/images/student-bedroom.jpg',
  },
  {
    id: 'leasing',
    num: '03',
    title: 'Leasing Program',
    tag: 'Estancias de mediano y largo plazo',
    desc: 'Soluciones de arrendamiento residencial acompañadas por nuestro equipo en Canadá para estudiantes, familias o estancias académicas prolongadas.',
    href: 'https://ihomestay.ca/leasing-program/',
    flow: 'student',
    cta: 'Request Leasing Info',
    img: '/images/toronto-city.jpg',
  },
  {
    id: 'transport',
    num: '04',
    title: 'Transport Service',
    tag: 'Servicio adicional · Aeropuerto y traslados',
    desc: 'Desde recepciones puntuales en el aeropuerto hasta traslados diarios cómodos y seguros. Atendemos estudiantes individuales, familias y grupos escolares grandes.',
    href: 'https://ihomestay.ca/contact/',
    flow: 'student',
    cta: 'Book Transfer',
    img: '/images/airport-pickup.jpg',
  },
];

export const DESTINATIONS = [
  {
    id: 'toronto',
    name: 'Toronto',
    tagline: 'A cosmopolitan city',
    taglineEs: 'Una ciudad cosmopolita',
    status: 'Activa',
    transit: 'TTC Subway & GO Transit',
    href: 'https://ihomestay.ca/destinations/toronto/',
    img: '/images/toronto-city.jpg',
    active: true,
  },
  {
    id: 'montreal',
    name: 'Montréal',
    tagline: 'A vibrant and cultural city',
    taglineEs: 'Vibrante, bilingüe y cultural',
    status: 'Activa',
    transit: 'Metro STM · EN / FR',
    href: 'https://ihomestay.ca/destinations/montreal/',
    img: '/images/montreal-city.jpg',
    active: true,
  },
  {
    id: 'vancouver',
    name: 'Vancouver',
    tagline: 'Where nature meets the city',
    taglineEs: 'Donde la naturaleza se une con la ciudad',
    status: 'Activa',
    transit: 'SkyTrain & TransLink',
    href: 'https://ihomestay.ca/destinations/vancouver/',
    img: '/images/vancouver-city.jpg',
    active: true,
  },
  {
    id: 'calgary',
    name: 'Calgary',
    tagline: 'Expanding for 2027',
    taglineEs: 'Expansión 2027 (por confirmar)',
    status: '2027',
    transit: 'CTrain & Calgary Transit',
    href: 'https://ihomestay.ca/destinations/',
    img: '/images/toronto-city.jpg',
    active: false,
  },
  {
    id: 'ottawa',
    name: 'Ottawa',
    tagline: 'Expanding for 2027',
    taglineEs: 'Expansión 2027 (por confirmar)',
    status: '2027',
    transit: 'OC Transpo O-Train',
    href: 'https://ihomestay.ca/destinations/',
    img: '/images/dinner-table.jpg',
    active: false,
  },
];

export const TRUSTED_PARTNERS = [
  'ILAC',
  'EC English',
  'Kaplan International',
  'Seneca Polytechnic',
  'George Brown College',
  'Centennial College',
  'ILSC Education Group',
];

export const BLOG_POSTS = [
  {
    title: '5 Reasons why iHomestay is the best option for Homestay',
    date: '27/01/2025',
    category: 'Homestay Guide',
    href: 'https://ihomestay.ca/5-reasons-why-ihomestay-is-the-best-option-for-homestay-accommodation/',
  },
  {
    title: '10 tips for being a great homestay host',
    date: '27/01/2025',
    category: 'Host Families',
    href: 'https://ihomestay.ca/10-tips-for-being-a-great-homestay-host/',
  },
  {
    title: 'What is a Homestay? Everything you need to know',
    date: '27/01/2025',
    category: 'Student Life',
    href: 'https://ihomestay.ca/what-is-a-homestay/',
  },
  {
    title: 'Benefits of Staying in a Homestay in Canada',
    date: '04/11/2024',
    category: 'Culture & Immersion',
    href: 'https://ihomestay.ca/benefits-of-staying-in-a-homestay/',
  },
  {
    title: 'Packing Tips for Your Trip to Canada',
    date: '27/01/2025',
    category: 'Travel Prep',
    href: 'https://ihomestay.ca/packing-tips-for-your-trip-to-canada/',
  },
  {
    title: 'FAQs About a Canada Study & Travel Stay',
    date: '27/01/2025',
    category: 'FAQs',
    href: 'https://ihomestay.ca/faqs-about-a-canada-vacation/',
  },
];

export const FAQ_ITEMS = [
  {
    q: '¿Qué modalidades de alojamiento ofrece iHomestay Canada?',
    a: 'Ofrecemos tres programas principales: Homestay con familias anfitrionas verificadas, Co-Living en residencias compartidas modernas y nuestro Leasing Program, además de servicio de transporte desde el aeropuerto y para grupos.',
  },
  {
    q: '¿En qué ciudades de Canadá tienen presencia?',
    a: 'Contamos con destinos activos en Toronto, Montréal y Vancouver, y preparación de apertura 2027 para Calgary y Ottawa.',
  },
  {
    q: '¿Cómo puedo realizar un pago (Make a Payment)?',
    a: 'Todos los pagos se procesan en dólares canadienses (CAD) mediante tarjeta (Stripe/Moneris), Interac e-Transfer desde bancos canadienses, transferencia internacional con factura PDF o a través de tu agencia socia.',
  },
  {
    q: '¿Cómo colaboran con agencias educativas y escuelas?',
    a: 'A través de nuestro programa Strategic Partner e iHomeHub ofrecemos tarifas netas en CAD, gestión de grupos, seguimiento en tiempo real y facturación consolidada.',
  },
];

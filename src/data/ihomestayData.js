export const SITE_CONTACT = {
  brand: 'iHomestay Canada',
  address: '421 Eglinton Ave W Suite #8, Toronto, ON M5N 1A4',
  email: 'info@ihomestay.ca',
  phone: '+1 (416) 579-9541',
  phoneHref: 'tel:+14165799541',
  whatsappHref: 'https://wa.me/14165799541',
  hubUrl: 'https://app.ihomehub.ca',
  hubLabel: 'app.ihomehub.ca',
  studentsServed: '2,700+',
  yearsExperience: '25+',
};

export const PARTNER_LOGOS = [
  { name: 'Estudiantes Embajadores', src: '/images/ihomestay/partners/estudiantes-embajadores.png' },
  { name: 'Tryp Canada', src: '/images/ihomestay/partners/tryp-canada.png' },
  { name: 'Mundo 360', src: '/images/ihomestay/partners/mundo-360.png' },
  { name: 'Study Project', src: '/images/ihomestay/partners/study-project.png' },
  { name: 'Holmes Institute Canada', src: '/images/ihomestay/partners/holmes-institute.png' },
  { name: 'You Can Learn', src: '/images/ihomestay/partners/you-can-learn.png' },
  { name: 'Hansa Language Centre', src: '/images/ihomestay/partners/hansa.png' },
  { name: 'Estudia Viajando', src: '/images/ihomestay/partners/estudia-viajando.png' },
  { name: 'English Path', src: '/images/ihomestay/partners/english-path.png' },
  { name: 'SGIC', src: '/images/ihomestay/partners/sgic.png' },
];

export const DESTINATIONS_DATA = [
  {
    id: 'toronto',
    name: 'Toronto',
    province: 'Ontario',
    airport: 'Toronto Pearson (YYZ)',
    tagline: 'A cosmopolitan city',
    transit: 'TTC Subway & GO Transit · GTA',
    status: 'Active',
    img: '/images/ihomestay/real/toronto-1.jpg',
    fallbackImg: '/images/toronto-city.jpg',
    summary:
      'Our headquarters and largest network of verified host families, co-living residences, and leasing properties across the Greater Toronto Area.',
    startingRate: '$315 CAD / week',
    commuteAvg: '25 – 45 min by TTC Subway & Bus',
    neighborhoods: ['Midtown & Eglinton', 'North York', 'Etobicoke', 'Scarborough', 'High Park & Bloor West', 'East York'],
    nearbySchools: ['University of Toronto', 'Toronto Metropolitan University', 'George Brown College', 'Seneca Polytechnic', 'ILAC · Hansa · SGIC · English Path'],
    gallery: [
      { src: '/images/ihomestay/banco/toronto-nathan-phillips-group.jpg', caption: 'iHomestay students at Nathan Phillips Square' },
      { src: '/images/ihomestay/banco/ihomestay-airport-sign.jpg', caption: 'Warm Toronto Pearson (YYZ) arrivals' },
      { src: '/images/ihomestay/banco/host-family-frontyard.jpg', caption: 'Welcoming GTA residential homes' },
    ],
  },
  {
    id: 'montreal',
    name: 'Montreal',
    province: 'Quebec',
    airport: 'Montréal-Trudeau (YUL)',
    tagline: 'A vibrant and cultural city',
    transit: 'STM Metro · English & French',
    status: 'Active',
    img: '/images/ihomestay/real/montreal-1.jpg',
    fallbackImg: '/images/montreal-city.jpg',
    summary:
      'Bilingual cultural immersion with welcoming host families and accessible student residences close to downtown campuses.',
    startingRate: '$315 CAD / week',
    commuteAvg: '20 – 40 min by STM Metro',
    neighborhoods: ['Plateau-Mont-Royal', 'NDG (Notre-Dame-de-Grâce)', 'Côte-des-Neiges', 'Verdun', 'Rosemont', 'Westmount Border'],
    nearbySchools: ['McGill University', 'Concordia University', 'Université de Montréal', 'Lasalle College', 'EC Montreal · ILSC · BLI'],
    gallery: [
      { src: '/images/ihomestay/banco/students-townhouse-group.jpg', caption: 'Charming residential neighborhoods' },
      { src: '/images/ihomestay/banco/students-residence-friends.jpg', caption: 'International student community' },
      { src: '/images/ihomestay/banco/residence-arrival-transfer.jpg', caption: 'Seamless arrival & local support' },
    ],
  },
  {
    id: 'vancouver',
    name: 'Vancouver',
    province: 'British Columbia',
    airport: 'Vancouver International (YVR)',
    tagline: 'Where nature meets the city',
    transit: 'SkyTrain & TransLink · BC',
    status: 'Active',
    img: '/images/ihomestay/real/vancouver-1.jpg',
    fallbackImg: '/images/vancouver-city.jpg',
    summary:
      'Coastal living paired with trusted host families and seamless airport reception for international students and groups.',
    startingRate: '$330 CAD / week',
    commuteAvg: '25 – 45 min by SkyTrain & Bus',
    neighborhoods: ['Burnaby & Metrotown', 'New Westminster', 'Kitsilano & West Side', 'North Vancouver', 'Richmond', 'East Vancouver'],
    nearbySchools: ['UBC (University of British Columbia)', 'Simon Fraser University', 'Langara College', 'BCIT', 'ILAC · Tamwood · VanWest'],
    gallery: [
      { src: '/images/ihomestay/banco/suburban-home-arrival.jpg', caption: 'Safe homes connected to SkyTrain' },
      { src: '/images/ihomestay/banco/host-couple-porch.jpg', caption: 'Warm West Coast family hospitality' },
      { src: '/images/ihomestay/banco/students-canada-pennant.jpg', caption: 'Unforgettable student arrivals in BC' },
    ],
  },
];

export const HOMESTAY_DATA = {
  eyebrow: 'Student Housing · Homestay',
  title: 'Accommodation in Canada',
  subtitle:
    'Studying in Canada is more than attending classes; it’s about experiencing the culture, improving your English, and feeling at home. At iHomestay, we connect you with welcoming and reliable host families who will make your stay unforgettable.',
  heroImg: '/images/ihomestay/banco/homestay-dining-students.jpg',
  gallery: [
    { src: '/images/ihomestay/banco/suburban-home-arrival.jpg', caption: 'Warm family moments at home' },
    { src: '/images/ihomestay/banco/driveway-luggage-arrival.jpg', caption: 'Welcoming Canadian host families' },
    { src: '/images/ihomestay/banco/host-family-living.jpg', caption: 'Safe homes near transit & schools' },
    { src: '/images/ihomestay/banco/modern-home-student.jpg', caption: 'Your Canadian home away from home' },
  ],
  benefits: [
    {
      num: '01',
      title: 'Comfortable Private Rooms',
      desc: 'Each student enjoys a private room equipped with a desk and chair, perfect for studying and relaxation.',
    },
    {
      num: '02',
      title: 'Reliable Internet Access',
      desc: 'Stay connected with fast internet for your educational and communication needs.',
    },
    {
      num: '03',
      title: 'Essential Amenities',
      desc: 'Access to bathroom and laundry facilities ensures convenience and comfort throughout your stay.',
    },
    {
      num: '04',
      title: '24/7 Support',
      desc: 'iHomestay Canada offers continuous assistance to ensure your experience is smooth and enjoyable.',
    },
    {
      num: '05',
      title: 'Safe and Welcoming Homes',
      desc: 'Host families are carefully selected and provide a caring, warm atmosphere for all students.',
    },
    {
      num: '06',
      title: 'Verified Host Families',
      desc: 'Our host families are carefully examined with comprehensive security checks, ensuring your safety, comfort, and peace of mind.',
    },
  ],
  rateCardNote: 'Toronto & Montreal · Valid October 2026 – September 2027 · CAD',
  rates: {
    lowSeason: {
      label: 'Low Season',
      period: 'September – April',
      rows: [
        { room: 'Private Room', meals: 'No meals', weekly: '$315', fourWeeks: '$1,260', extraDay: '$53' },
        { room: 'Private Room', meals: '2 meals · Half Board', weekly: '$360', fourWeeks: '$1,440', extraDay: '$60' },
        { room: 'Private Room', meals: '3 meals · Full Board', weekly: '$380', fourWeeks: '$1,520', extraDay: '$63' },
        { room: 'Shared Room', meals: '2 meals · Half Board', weekly: '$320', fourWeeks: '$1,280', extraDay: '$54' },
        { room: 'Shared Room', meals: '3 meals · Full Board', weekly: '$345', fourWeeks: '$1,380', extraDay: '$58' },
      ],
    },
    highSeason: {
      label: 'High Season',
      period: 'May – August',
      rows: [
        { room: 'Private Room', meals: 'No meals', weekly: '$345', fourWeeks: '$1,380', extraDay: '$58' },
        { room: 'Private Room', meals: '2 meals · Half Board', weekly: '$390', fourWeeks: '$1,560', extraDay: '$65' },
        { room: 'Private Room', meals: '3 meals · Full Board', weekly: '$410', fourWeeks: '$1,640', extraDay: '$68' },
        { room: 'Shared Room', meals: '2 meals · Half Board', weekly: '$350', fourWeeks: '$1,400', extraDay: '$59' },
        { room: 'Shared Room', meals: '3 meals · Full Board', weekly: '$375', fourWeeks: '$1,500', extraDay: '$63' },
      ],
    },
  },
};

export const COLIVING_DATA = {
  eyebrow: 'Homestay in Canada · Co-Living',
  title: 'Co-Living Residences',
  subtitle:
    'Experience the perfect blend of safety, comfort, and flexibility during your stay in Canada. Whether you’re a professional on the move, a family starting fresh, or an international student embarking on a new journey, we offer solutions to make you feel right at home.',
  gallery: [
    { src: '/images/ihomestay/banco/students-residence-friends.jpg', caption: 'Modern furnished student spaces' },
    { src: '/images/ihomestay/banco/student-residence-entry.jpg', caption: 'Seamless move-in & prime locations' },
    { src: '/images/ihomestay/banco/modern-home-student.jpg', caption: 'Shared lounges & study-ready living' },
  ],
  benefits: [
    {
      num: '01',
      title: 'Furnished & Comfortable Spaces',
      desc: 'Each accommodation includes a room equipped to ensure comfort and functionality during your stay in Canada.',
    },
    {
      num: '02',
      title: 'Prime Locations & Accessibility',
      desc: 'Our properties are located in safe and well-connected areas, close to public transportation, educational centers, and shopping centers.',
    },
    {
      num: '03',
      title: 'All-Inclusive Utilities',
      desc: 'Electricity, water, and high-speed internet are included in the cost of accommodation.',
    },
    {
      num: '04',
      title: 'Housekeeping & Laundry',
      desc: 'Most accommodations include laundry and maintenance services for added convenience.',
    },
  ],
};

export const LEASING_DATA = {
  eyebrow: 'Services · Leasing Program',
  title: 'Leasing Program',
  subtitle:
    'High-quality housing options for executives, new residents, and students. Hassle-free leasing with clear contracts and ongoing support.',
  heroImg: '/images/ihomestay/banco/driveway-luggage-arrival.jpg',
  pillars: [
    { num: '01', title: 'Strategic Locations', desc: 'Properties selected for safety, transit access, and proximity to business and academic hubs.' },
    { num: '02', title: 'Transparent Conditions', desc: 'Clear Canadian lease agreements with zero hidden clauses and upfront pricing.' },
    { num: '03', title: 'Personalized Attention', desc: 'End-to-end onboarding and ongoing property coordination from our Toronto team.' },
  ],
  forLandlords: [
    'Fixed rental payments with reliable monthly consistency.',
    'Thorough tenant assessments and background checks.',
    'Maintenance, minor repairs, and regular inspections to preserve property value.',
  ],
  forTenants: [
    'Flexible, high-quality housing options for executives, new residents, and students.',
    'Transparent lease agreements and dedicated customer service.',
    'Stress-free move-in coordination from start to finish.',
  ],
  gallery: [
    { src: '/images/ihomestay/banco/modern-home-student.jpg', caption: 'Move-in ready interiors' },
    { src: '/images/ihomestay/banco/residence-arrival-transfer.jpg', caption: 'Executive & student suites' },
    { src: '/images/ihomestay/banco/suburban-home-arrival.jpg', caption: 'Inspected & maintained properties' },
    { src: '/images/ihomestay/banco/homestay-door-checkin.jpg', caption: 'Clear, transparent leasing' },
  ],
};

export const HOST_FAMILIES_DATA = {
  eyebrow: 'Host Families · Become a Host',
  title: 'Become a Host Family in Canada',
  subtitle:
    'Hosting an international student is a rewarding experience. You’re not just offering a place to stay—you’re helping someone adjust to a new culture while building meaningful connections and learning about different traditions.',
  heroImg: '/images/ihomestay/banco/host-family-living.jpg',
  reasons: [
    { num: '01', title: 'Earn Extra Income', desc: 'Get compensated monthly in CAD for opening your home to international students.' },
    { num: '02', title: 'Cultural Exchange', desc: 'Share your lifestyle and experience new cultures without leaving home.' },
    { num: '03', title: 'A Fulfilling Experience', desc: 'Help a student feel welcome, safe, and supported throughout their stay in Canada.' },
    { num: '04', title: 'Lifelong Friendships', desc: 'Build meaningful international connections that can last a lifetime.' },
  ],
  steps: [
    { num: '01', title: 'Apply', desc: 'Fill out a quick form about your home, city, and available rooms.' },
    { num: '02', title: 'Meets Our Approval Standards', desc: 'Your profile goes through a careful review, followed by a home visit and an interview.' },
    { num: '03', title: 'Welcome Your Guest', desc: 'We connect you with a compatible international student.' },
    { num: '04', title: 'Enjoy the Experience', desc: 'Share cultures, create memories, and make a difference.' },
  ],
  gallery: [
    { src: '/images/ihomestay/banco/homestay-dining-students.jpg', caption: 'Warm family hospitality' },
    { src: '/images/ihomestay/banco/host-family-frontyard.jpg', caption: 'Cultural exchange at home' },
    { src: '/images/ihomestay/banco/host-family-driveway.jpg', caption: 'Welcoming Canadian homes' },
    { src: '/images/ihomestay/banco/student-evening-home.jpg', caption: 'Dedicated support from our team' },
  ],
};

export const ABOUT_DATA = {
  eyebrow: 'About · Your Home in Canada',
  title: 'Canadian Homestay: Comfort, Culture & Connection',
  subtitle:
    'A team committed to international students. With a blend of expertise and genuine passion, we ensure every student feels supported and cared for during their stay in Canada.',
  heroImg: '/images/ihomestay/banco/students-canada-pennant.jpg',
  mission:
    'At iHomestay Canada, our highest priorities are the well-being and safety of our students, employees, and accommodation providers. We are dedicated to delivering an exceptional experience for every student in our accommodations program. Our host families share this commitment and maintain the highest standards of care to ensure a safe and nurturing environment for all.',
  vision:
    'We will always strive to provide exceptional quality services and encourage relationship building with agencies and our families in keeping with our core values: respect, integrity, inclusiveness, and collaboration.',
  whyUs: [
    {
      num: '01',
      title: 'Trusted Expertise',
      desc: 'With over 25 years of experience, we’re your reliable partner in delivering personalized services for a smooth and memorable journey.',
      img: '/images/ihomestay/banco/student-arrival-square.jpg',
    },
    {
      num: '02',
      title: 'Exceptional Host Families',
      desc: 'Our handpicked host families offer not just a place to stay, but a warm, secure, and welcoming home.',
      img: '/images/ihomestay/banco/student-airport-jacket.jpg',
    },
    {
      num: '03',
      title: 'Student-Centered Approach',
      desc: 'Your well-being, safety, and happiness are at the heart of everything we do, ensuring a truly fulfilling experience.',
      img: '/images/ihomestay/banco/student-canada-smile.jpg',
    },
  ],
};

export const RESIDENCE_DATA = {
  title: 'Student Residences',
  heroLine1: 'Student Residences',
  heroLine2: 'in prime locations.',
  watermark: 'RESIDENCE',
  subtitle:
    'Modern, secure student residences in Toronto, Montreal, and Vancouver with private or shared suites, study lounges, and direct transit access to major campuses.',
  heroImg: '/images/ihomestay/banco/residence-arrival-transfer.jpg',
  diptychImgs: [
    '/images/ihomestay/banco/students-house-front.jpg',
    '/images/ihomestay/banco/students-townhouse-group.jpg',
  ],
  benefitsTitle: 'Independence with full campus connectivity',
  benefitsLead:
    'Ideal for college, university, and language students seeking an independent residence lifestyle backed by iHomestay Canada’s 24/7 local support.',
  benefits: [
    { num: '01', title: 'Private & Shared Suites', desc: 'Furnished bedrooms with study desk, wardrobe, and high-speed Wi-Fi ready from day one.' },
    { num: '02', title: 'Campus-Proximate Transit', desc: 'Steps from TTC Subway, STM Metro, and SkyTrain corridors for fast daily commutes.' },
    { num: '03', title: 'All-Inclusive Utilities', desc: 'Heating, electricity, water, Wi-Fi, and shared kitchen/laundry facilities included.' },
    { num: '04', title: '24/7 Local Support', desc: 'On-call iHomestay assistance, check-in coordination, and optional airport pickup.' },
  ],
  galleryTitle: 'Explore our Canadian residence network',
  gallery: [
    { src: '/images/ihomestay/banco/students-residence-friends.jpg', caption: 'Downtown & midtown Toronto residences' },
    { src: '/images/ihomestay/banco/student-residence-entry.jpg', caption: 'Bilingual student hubs in Montreal' },
    { src: '/images/ihomestay/banco/students-stone-home.jpg', caption: 'Modern coastal suites in Vancouver' },
  ],
  applyHref: '/apply?program=residence',
};

export const GROUP_SUPPORT_DATA = {
  title: 'Group Support',
  heroLine1: 'End-to-end support',
  heroLine2: 'for student groups.',
  watermark: 'GROUPS',
  subtitle:
    'Complete accommodation, airport reception, and daily logistics for cohorts of 10 to 500+ students across Canada.',
  heroImg: '/images/ihomestay/banco/cohort-airport-welcome.jpg',
  diptychImgs: [
    '/images/ihomestay/banco/airport-suv-pickup.jpg',
    '/images/ihomestay/banco/students-curbside-duo.jpg',
  ],
  benefitsTitle: 'Built for groups from 10 to 500+ students',
  benefitsLead:
    'Whether coordinating a high school exchange, university faculty-led trip, or language cohort, our Toronto team manages every operational detail.',
  benefits: [
    { num: '01', title: 'Clustered Host Placements', desc: 'Students placed in vetted host families grouped by neighborhood and transit line for easy supervision.' },
    { num: '02', title: 'Airport Meet & Greet', desc: 'Private buses, vans, and dedicated staff welcoming your group at YYZ, YUL, or YVR.' },
    { num: '03', title: 'Curated Cultural Excursions', desc: 'CN Tower, Niagara Falls, Montreal Old Port, and weekend itineraries booked end-to-end.' },
    { num: '04', title: 'Consolidated Partner Billing', desc: 'Single net CAD invoice and live cohort tracking inside app.ihomehub.ca.' },
  ],
  galleryTitle: 'Coordinated group arrivals & excursions',
  gallery: [
    { src: '/images/ihomestay/banco/group-cohort-arrival.jpg', caption: 'High school & university cohorts' },
    { src: '/images/ihomestay/banco/airport-reception-team.jpg', caption: 'Dedicated arrival reception team' },
    { src: '/images/ihomestay/banco/students-duo-airport.jpg', caption: 'Guided city & cultural tours' },
  ],
  applyHref: '/become-a-school#partner-form',
};

export const CAMPS_DATA = {
  title: 'Youth & Summer Camps',
  heroLine1: 'Safe, unforgettable',
  heroLine2: 'Canadian camps.',
  watermark: 'CAMPS',
  subtitle:
    'Specially vetted host families, custodianship coordination, full-board meals, and supervised activities for youth and summer camp programs in Canada.',
  heroImg: '/images/ihomestay/banco/students-airport-smiles.jpg',
  diptychImgs: [
    '/images/ihomestay/banco/students-pair-pennant.jpg',
    '/images/ihomestay/banco/student-canada-flag.jpg',
  ],
  benefitsTitle: 'Designed for youth safety & cultural immersion',
  benefitsLead:
    'Parents, schools, and camp directors trust our strict screening standards and 24/7 bilingual supervision for junior and teen travelers.',
  benefits: [
    { num: '01', title: 'Police-Checked Host Families', desc: 'Criminal record checks for every adult in the household plus in-home inspections.' },
    { num: '02', title: 'Full Board Meal Plans', desc: 'Nutritious breakfast, packed lunch for camp days, and warm family dinners.' },
    { num: '03', title: 'Custodianship & Under-18 Care', desc: 'Optional Canadian custodianship documentation and airport accompaniment.' },
    { num: '04', title: 'YLC & Seasonal Programs', desc: 'Seamless integration with summer language camps, sports camps, and winter immersions.' },
  ],
  galleryTitle: 'Moments from our summer & winter camps',
  gallery: [
    { src: '/images/ihomestay/banco/toronto-nathan-phillips-group.jpg', caption: 'Toronto city exploration & weekend trips' },
    { src: '/images/ihomestay/banco/student-flag-arrival.jpg', caption: 'Exciting camp arrivals & orientation' },
    { src: '/images/ihomestay/banco/student-sunny-pennant.jpg', caption: 'Lifelong international friendships' },
  ],
  applyHref: '/become-a-school#partner-form',
};

export const PERSONALIZED_DATA = {
  title: 'Personalized Programs',
  heroLine1: 'Tailor-made stays',
  heroLine2: 'built around you.',
  watermark: 'TAILOR-MADE',
  subtitle:
    'Custom Canadian accommodation, dietary care, private transfers, and concierge logistics designed for students, families, and VIP or specialized cohorts.',
  heroImg: '/images/ihomestay/banco/airport-curbside-welcome.jpg',
  diptychImgs: [
    '/images/ihomestay/banco/student-porch-arrival.jpg',
    '/images/ihomestay/banco/student-evening-home.jpg',
  ],
  benefitsTitle: 'Every detail adapted to your needs',
  benefitsLead:
    'From special dietary requirements and private-bathroom suites to custom arrival schedules and executive relocations, we build each stay from scratch.',
  benefits: [
    { num: '01', title: 'Custom Dietary & Lifestyle Match', desc: 'Vegetarian, vegan, halal, kosher, or allergy-aware host families matched with care.' },
    { num: '02', title: 'Urgent & Short-Notice Placements', desc: 'Priority matching when arrival dates shift or last-minute housing is needed.' },
    { num: '03', title: 'Private Door-to-Door Transfers', desc: 'Dedicated airport pickup, drop-off, and personalized city orientation.' },
    { num: '04', title: 'Dedicated Bilingual Advisor', desc: 'One-on-one coordination in English, Spanish, French, or Portuguese before and during your stay.' },
  ],
  galleryTitle: 'Personalized care at every step',
  gallery: [
    { src: '/images/ihomestay/banco/student-pickup-portrait.jpg', caption: 'Personalized arrival welcome' },
    { src: '/images/ihomestay/banco/student-terminal-welcome.jpg', caption: 'Tailored suites & study spaces' },
    { src: '/images/ihomestay/banco/student-driveway-luggage.jpg', caption: 'Carefully matched host families' },
  ],
  applyHref: '/apply?program=personalized',
};

export const INSTITUTE_INFO = {
  name: 'GIFT Autonomous',
  subtitle: 'Gandhi Institute for Technology',
  phone: '+917873008163',
  phoneDisplay: '+91-7873008163',
  email: 'info@gift.edu.in',
  campusAddress: 'Gramadiha, Gangapada, Bhubaneswar, Odisha - 752054',
  cityOfficeAddress: 'B-004, Krishna Tower, Nayapalli, Bhubaneswar - 751012',
  copyright: '© 2007-2026 Gandhi Institute for Technology (GIFT) Autonomous, Bhubaneswar, Odisha.',
}

const programLink = (label, slug) => ({ label, to: `/programmes#${slug}` })

export const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', children: [
    { label: 'About the Institute', to: '/about-the-institute' },
    { label: 'Vision & Mission', to: '/vision-and-mission' },
    { label: "Principal's Message", to: '/principals-message' },
    { label: 'Institution Organogram', to: '/institution-organogram' },
    { label: 'Awards & Achievements', to: '/awards-achievements' },
  ] },
  { label: 'Programmes', children: [
    programLink('Diploma', 'diploma'),
    programLink('B.Tech', 'b-tech'),
    programLink('BCA', 'bca'),
    programLink('BBA', 'bba'),
    programLink('MBA', 'mba'),
    programLink('MCA', 'mca'),
    programLink('M.Tech', 'm-tech'),
    programLink('WOP: ESE', 'wop-ese'),
    programLink('WOP: Turbo Machinery', 'turbo-machinery'),
    { label: 'Ph.D', to: '/phd' },
    programLink('AI / ML', 'ai-ml'),
    programLink('IT & Systems Management', 'it-systems'),
    programLink('Digital Marketing', 'digital-marketing'),
    programLink('Agri-Business Management', 'agri-business'),
  ] },
  { label: 'R&D', children: [
    { label: 'Publications', to: '/publications' },
    { label: 'Patents', to: '/patents' },
    { label: 'Research Policy', to: '/research-policy' },
  ] },
  { label: 'Placements', children: [
    { label: 'Placement Overview', to: '/placement' },
    { label: 'Placement Assistance', to: '/placement-assistance' },
    { label: 'Self Development', to: '/self-development-placement' },
    { label: 'Career Guidance', to: '/career-guidance' },
  ] },
  { label: 'Notices', children: [
    { label: 'Parents / Guardians', to: '/notices?tab=parents' },
    { label: 'Employers', to: '/notices?tab=employers' },
    { label: 'GATE 2027', to: '/notices?tab=gate2027' },
  ] },
  { label: 'Admission', children: [
    { label: 'Admission Inquiry', to: '/admission-inquiry' },
    { label: 'Scholarships', to: '/admission-scholarship' },
    { label: 'Fees Structure', to: '/fees-structure' },
    { label: 'Online Fee Payment', to: '/online-fee-payment' },
  ] },
  { label: 'Facility', children: [
    { label: 'Infrastructure', to: '/infrastructure' },
    { label: 'In-Campus Hostels', to: '/in-campus-hostels' },
    { label: 'Canteen & Cafeteria', to: '/canteen-and-cafetaria' },
    { label: 'Gymnasium & Sports', to: '/gymnasium-and-sports' },
  ] },
  { label: 'Cells', children: [
    { label: 'Grievance Redressal Cell', to: '/grievances-redressal-cell' },
    { label: 'Anti-Ragging Cell', to: '/anti-ragging-cell' },
  ] },
  { label: 'Links', children: [
    { label: 'Mandatory Disclosure', to: '/mandatory-disclosure' },
  ] },
  { label: 'Academics', children: [
    { label: 'Academic Calendar', to: '/academic-calendar' },
    { label: 'Academic Regulations', to: '/academic-regulations' },
    { label: 'Diploma Syllabus', to: '/syllabus?tab=diploma' },
    { label: '2026 B-Tech Syllabus', to: '/syllabus?tab=btech' },
    { label: '2026P PG Syllabus', to: '/syllabus?tab=pg' },
  ] },
  { label: 'Direct Links', children: [
    { label: 'Alumni', to: '/alumni' },
    { label: 'IQAC', to: '/iqac' },
    { label: 'NIRF', to: '/nirf' },
    { label: 'FAQ', to: '/faq' },
  ] },
  { label: 'Conference', children: [
    { label: 'AGTSD-2026', to: '/agtsd-2026' },
  ] },
  { label: 'Campus', children: [
    { label: 'Campus Facilities', to: '/infrastructure' },
    { label: 'Campus Location', to: '/#location-map' },
  ] },
  { label: 'Contact', children: [
    { label: 'Admission Inquiry', to: '/admission-inquiry' },
    { label: 'Contact GIFT', to: '/admission-inquiry' },
  ] },
]

export const navigation = NAV_ITEMS

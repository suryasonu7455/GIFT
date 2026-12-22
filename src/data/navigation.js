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

export const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', children: [
    { label: 'About the Institute', to: '/about-the-institute' },
    { label: 'Awards & Achievements', to: '/awards-achievements' },
    { label: 'Infrastructure', to: '/infrastructure' },
    { label: 'In-Campus Hostels', to: '/in-campus-hostels' },
  ] },
  { label: 'Programs', children: [
    { label: 'Diploma', to: '/about-the-institute' },
    { label: 'B.Tech', to: '/about-the-institute' },
    { label: 'BCA', to: '/about-the-institute' },
    { label: 'BBA', to: '/about-the-institute' },
    { label: 'MBA', to: '/about-the-institute' },
    { label: 'MCA', to: '/about-the-institute' },
    { label: 'M.Tech', to: '/about-the-institute' },
    { label: 'WOP: ESE & Turbo Machinery', to: '/about-the-institute' },
    { label: 'Ph.D', to: '/about-the-institute' },
    { label: 'AI/ML', to: '/about-the-institute' },
    { label: 'IT & Systems Management', to: '/about-the-institute' },
    { label: 'Digital Marketing', to: '/about-the-institute' },
    { label: 'Agri-Business Management', to: '/about-the-institute' },
  ] },
  { label: 'Academics', children: [
    { label: '2026 B-Tech Syllabus', to: '/fees-structure', section: '2026-btech-syllabus' },
    { label: '2026P PG', to: '/fees-structure', section: '2026p-pg' },
  ] },
  { label: 'Admissions', children: [
    { label: 'Admission Inquiry', to: '/admission-inquiry' },
    { label: 'Fees Structure', to: '/fees-structure' },
    { label: 'Online Fee Payment', to: '/online-fee-payment' },
  ] },
  { label: 'Placements', children: [
    { label: 'Placements', to: '/placement' },
    { label: 'Placement Assistance', to: '/placement-assistance' },
    { label: 'Self Development', to: '/self-development-placement' },
  ] },
  { label: 'Notices', children: [
    { label: 'Notice to Parents/Guardians', to: '/fees-structure', section: 'notice-parents' },
    { label: 'Notice for Employers', to: '/placement', section: 'notice-employers' },
    { label: 'Notice: GATE 2027', to: '/fees-structure', section: 'gate-2027' },
  ] },
  { label: 'Events', children: [
    { label: 'AGTSD-2026 National Conference', to: '/awards-achievements' },
    { label: 'FAQ', to: '/fees-structure', section: 'faq' },
  ] },
]

export const navigation = NAV_ITEMS

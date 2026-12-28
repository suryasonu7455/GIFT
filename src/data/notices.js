export const noticeTabs = [
  { id: 'parents', label: 'Parents / Guardians', title: 'Notice to Parents / Guardians' },
  { id: 'employers', label: 'Employers', title: 'Notice for Employers' },
  { id: 'gate2027', label: 'GATE 2027', title: 'Notice: GATE 2027' },
]

export const noticeLists = {
  parents: {
    title: 'Notice to Parents / Guardians',
    items: [
      { date: 'Academic notice', title: 'Student attendance and academic progress', text: 'Parents and guardians are encouraged to stay in touch with the institute regarding attendance, academic progress, and student wellbeing.' },
      { date: 'Campus information', title: 'Contact the institute for student updates', text: 'For current student or campus information, contact GIFT through its official phone and email channels.' },
    ],
  },
  employers: {
    title: 'Notice for Employers',
    items: [
      { date: 'Recruitment', title: 'Campus recruitment collaboration', text: 'Employers interested in recruitment drives, industry interaction, or student engagement may contact the placement and corporate relations team.' },
      { date: 'Industry partnership', title: 'Connect with GIFT', text: 'Share recruitment requirements and proposed schedules with the institute to coordinate suitable campus engagement.' },
    ],
  },
  gate2027: {
    title: 'Notice: GATE 2027',
    items: [
      { date: 'GATE 2027', title: 'Plan for the GATE examination', text: 'Candidates should check the official GATE website for confirmed dates, eligibility, application instructions, and examination updates.' },
      { date: 'Preparation', title: 'Academic guidance', text: 'Students may contact their department to enquire about faculty guidance and preparation support.' },
    ],
  },
}

export const notices = [
  {
    date: '27 Jun 2022',
    title: 'Apply as a Supervisor / Co-Supervisor to Ph.D. Programme',
    text: 'For queries, contact Mrs. Priyambada Nayak at +91-98612-60253 or dr.priyambada@gift.edu.in.',
    to: '/phd',
  },
  {
    date: '27 Jun 2022',
    title: 'GIFT: An MSME Incubation Centre',
    text: 'GIFT is recognized as a Host Institute / Business Incubator for implementation of the MSME scheme.',
    to: '/about-the-institute',
  },
  {
    date: '27 Jun 2022',
    title: 'International academic collaboration',
    text: 'GIFT has shared information about academic and research exchange collaboration with Prince of Songkla University, Phuket, Thailand.',
    to: '/about-the-institute',
  },
]

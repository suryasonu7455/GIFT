const listSection = (title, items) => ({ title, items })
const paragraphSection = (title, text) => ({ title, text })

export const referencePageDetails = {
  'academic-statistics': [
    listSection('Institutional information', [
      { title: 'Academic profile', text: 'Programme, enrolment, and learning-resource information is reported through the institute’s annual disclosures.' },
      { title: 'Use the latest record', text: 'Statistics can change by academic year; refer to the current official report when using figures.' },
    ]),
  ],
  'affiliations-and-accreditations': [
    listSection('Approvals and quality recognition', [
      { title: 'Regulatory approval', text: 'AICTE approval records and applicable university or state-board affiliations are provided in the official archives.' },
      { title: 'Accreditation', text: 'The institute lists NAAC and NBA accreditation information for applicable programmes and branches.' },
      { title: 'Research and learning networks', text: 'The institutional profile also records SIRO recognition, remote-centre activity, and MSME incubation recognition.' },
    ]),
  ],
  'approved-intake': [
    listSection('How to read the intake record', [
      'Use the year shown in the approved-intake document; capacity is programme- and approval-year-specific.',
      'Intake figures are not a guarantee of current vacancies or admission.',
      'For the latest seat availability, confirm with the GIFT admission office before applying.',
    ]),
  ],
  aicte: [paragraphSection('Approval archive', 'The archive is arranged by approval year. Each Extension of Approval (EOA) record is an official reference for the programmes and approved capacity covered by that year.')],
  aishe: [paragraphSection('Institutional survey returns', 'AISHE returns are annual institutional submissions. Select the matching academic year when checking institution-level education statistics.')],
  bput: [paragraphSection('University affiliation records', 'The year-wise archive contains affiliation documents for programmes under Biju Patnaik University of Technology. Check the document year and programme coverage before relying on a record.')],
  diploma: [paragraphSection('Diploma affiliation records', 'These documents relate to Diploma programmes and their applicable state-board affiliation. Use the year shown on each record to identify its coverage.')],
  'sctevt-affiliation': [
    listSection('Diploma affiliation', [
      'Diploma programme affiliation is maintained separately from degree-programme affiliation.',
      'The archive includes year-labelled records for the applicable SCTE&VT periods.',
      'Current programme approval and intake should be confirmed for the relevant admission year.',
    ]),
  ],
  'aicte-approval-letters': [paragraphSection('Approval documents', 'Use the approval-year documents to check the regulatory record for the institute. Approval details may change between academic years.')],
  'aishe-accreditation-letter': [paragraphSection('AISHE institutional record', 'This section provides institutional documents associated with the All India Survey on Higher Education. Check the reporting year and record title before using a document.')],
  'bput-affiliation-letter': [paragraphSection('BPUT affiliation', 'The affiliation record supports verification of the programmes and academic periods associated with BPUT. Refer to the official document for its complete scope.')],
  'diploma-affiliation-letter': [paragraphSection('Diploma affiliation', 'This section concerns affiliation documents for Diploma study. Verify the applicable board, programme, and academic year in the linked record.')],
  'iso-accreditation-letter': [paragraphSection('Quality certification', 'The certification record relates to the institute’s quality-management documentation. The certificate itself is the authoritative source for its scope and validity period.')],
  'nba-accreditation-letter': [paragraphSection('Programme accreditation', 'NBA accreditation is programme-specific. Consult the current certificate and its validity dates to confirm the branches and graduating batches covered.')],
  'naac-accreditation-letter': [paragraphSection('Institutional accreditation', 'The NAAC record contains the assessment and accreditation details published for the institute. Use the official certificate for grade, cycle, and validity information.')],
  ariia: [
    listSection('Innovation recognition', [
      { title: 'Published recognition', text: 'GIFT reports an ARIIA position of 29th All India in the “Band Excellent” category.' },
      { title: 'Assessment context', text: 'ARIIA recognises institutional innovation and entrepreneurship activity through a national assessment framework.' },
      { title: 'Evidence', text: 'Refer to the published institutional record for the category, year, and assessment details.' },
    ]),
  ],
  'name-change': [paragraphSection('Institutional identity record', 'The linked notification records the institute’s name change and related affiliation context. Refer to the official notice for the effective date and legal wording.')],
  'governing-body-meeting-2022': [paragraphSection('Meeting record', 'The Governing Body record is an institutional governance document. The linked proceedings are the source for agenda items, decisions, attendees, and follow-up actions.')],
  'governing-body-meeting-2023': [paragraphSection('Meeting record', 'The Governing Body record is an institutional governance document. The linked proceedings are the source for agenda items, decisions, attendees, and follow-up actions.')],
  'governing-body-meeting-2024': [paragraphSection('Meeting record', 'The Governing Body record is an institutional governance document. The linked proceedings are the source for agenda items, decisions, attendees, and follow-up actions.')],
  'governing-body-meeting-2025': [paragraphSection('Meeting record', 'The Governing Body record is an institutional governance document. The linked proceedings are the source for agenda items, decisions, attendees, and follow-up actions.')],
  'proceedings-of-1st-acm': [paragraphSection('Academic Council proceedings', 'Academic Council proceedings document academic decisions and recommendations. Open the official record for the approved agenda, resolutions, and meeting details.')],
  '2nd-academic-council-meeting': [paragraphSection('Academic Council proceedings', 'Academic Council proceedings document academic decisions and recommendations. Open the official record for the approved agenda, resolutions, and meeting details.')],
  'proceedings-of-3rd-acm': [paragraphSection('Academic Council proceedings', 'Academic Council proceedings document academic decisions and recommendations. Open the official record for the approved agenda, resolutions, and meeting details.')],
  'academic-council-meeting-2025': [paragraphSection('Academic Council proceedings', 'The 2025 record documents the Academic Council meeting and its academic business. Refer to the linked proceedings for decisions and action items.')],
  'statutory-bodies': [
    listSection('Institutional governance', [
      { title: 'Governing Body', text: 'Provides institutional-level oversight and considers key administrative and development matters.' },
      { title: 'Academic Council', text: 'Considers academic policies, programme matters, and teaching-learning quality.' },
      { title: 'Committees', text: 'Supporting committees contribute to focused reviews and recommendations; the approved membership and terms are defined in official records.' },
    ]),
  ],
  'budget-2021': [paragraphSection('Audit record', 'This financial-year record is provided for institutional transparency. Consult the official audit document for statements, schedules, and the auditor’s report.')],
  'budget-2022-23': [paragraphSection('Audit record', 'This financial-year record is provided for institutional transparency. Consult the official audit document for statements, schedules, and the auditor’s report.')],
  'budget-2023-24': [paragraphSection('Audit record', 'This financial-year record is provided for institutional transparency. Consult the official audit document for statements, schedules, and the auditor’s report.')],
  'academic-regulations-2024-25': [paragraphSection('Regulations and student guidance', 'The regulations document sets out academic rules for the indicated session. Students should check the applicable batch, programme, examination, and progression provisions in the official copy.')],
  'academic-regulations-2022-23': [paragraphSection('Regulations and student guidance', 'The regulations document sets out academic rules for the indicated session. Students should check the applicable batch, programme, examination, and progression provisions in the official copy.')],
  'bput-regulations': [paragraphSection('University regulations', 'The linked BPUT document contains university regulations for applicable affiliated programmes. Check the relevant programme and admission batch before referring to a clause.')],
  'events-and-activities': [
    listSection('Campus activity areas', [
      'Academic events include seminars, guest talks, conferences, and department-led workshops.',
      'Student activity includes clubs, competitions, cultural programmes, and community participation.',
      'Event dates and registration details are announced separately; use current notices for upcoming activities.',
    ]),
  ],
  'institute-logo': [
    listSection('Using the institutional identity', [
      'Use the official logo artwork for institute-related documents and presentations.',
      'Keep the original proportions and clear space around the mark; do not recolour or distort it.',
      'For print-quality artwork or brand-use guidance, contact the institute office.',
    ]),
  ],
  'research-group': [
    listSection('Research group structure', [
      { title: 'Faculty-led teams', text: 'Research groups connect faculty interests with student participation and department-level work.' },
      { title: 'Interdisciplinary work', text: 'Group topics may span technology, applications, and shared research problems across academic areas.' },
    ]),
    {
      title: 'Published Agricultural Engineering groups',
      text: 'The institute lists the following examples of faculty-led research areas.',
      table: {
        columns: ['Research area', 'Lead faculty', 'Example focus'],
        rows: [
          ['Farm mechanisation', 'Dr. Satyananda Swain', 'Agricultural machinery, precision methods, automation, and supply chains.'],
          ['Processing and food technology', 'Prof. Samir Ranjan Biswal', 'Food processing, preservation, storage, packaging, and value addition.'],
          ['Soil and water conservation', 'Prof. Nalini Sankar Behera', 'Watershed management, irrigation, groundwater, and remote sensing.'],
          ['Farm machinery and power', 'Prof. Banasmita Behera', 'Farm tools, machinery, power systems, and vibration studies.'],
          ['Renewable energy for agriculture', 'Dr. Satyananda Swain', 'Solar, biomass, biogas, and other agricultural energy sources.'],
        ],
      },
    },
  ],
  'knowledge-transfer': [
    listSection('From research to application', [
      'Identify a practical need from industry, public services, or the community.',
      'Connect subject expertise, student projects, and technical resources to develop a suitable response.',
      'Share outcomes through demonstrations, collaboration, publications, or other appropriate channels.',
    ]),
  ],
  'student-projects': [
    listSection('Student project archive', [
      { title: 'Department collections', text: 'The institute’s archive is arranged by Agriculture, Mechanical, Electrical and Electronics, Electronics and Communication, Civil, and Computer Science projects.' },
      { title: 'Learning outcomes', text: 'Projects provide experience in scoping a problem, working in a team, selecting a method, and presenting a result.' },
      { title: 'Project files', text: 'Use the department archive links and published project documents below to browse examples.' },
    ]),
  ],
  'faculty-projects': [
    listSection('Project information', [
      { title: 'Research and industry work', text: 'The published project register records sponsored and collaborative work across engineering departments.' },
      { title: 'Record fields', text: 'Entries identify the project, investigators, department, award year, funding source, duration, and sanctioned amount where reported.' },
      { title: 'Student participation', text: 'Faculty-led work can provide opportunities for students to observe or contribute to applied research and development.' },
    ]),
    {
      title: 'Selected published projects',
      table: {
        columns: ['Project area', 'Department', 'Award year', 'Published amount'],
        rows: [
          ['Engine performance using alternative fuel blends', 'Mechanical', '2019–20', 'Rs. 2,40,000'],
          ['Plastic-oil blended fuel and engine emissions', 'Mechanical', '2019–20', 'Rs. 2,50,000'],
          ['Supervisory control for industrial induction motors', 'Electrical', '2019–20', 'Rs. 3,00,000'],
          ['Hybrid energy for rural electrification', 'Electrical', '2019–20', 'Rs. 2,15,000'],
          ['Rainwater-harvesting structure quality control', 'Civil', '2019–20', 'Rs. 2,08,100'],
        ],
      },
    },
  ],
  seminars: [
    listSection('Seminar archive themes', [
      'Records are organised by subject area and may identify the convenor, speaker, date, and participant count.',
      'For current seminar announcements, check the institute’s latest event notices.',
    ]),
    {
      title: 'Selected historical seminars',
      table: {
        columns: ['Topic', 'Department / organiser', 'Published date'],
        rows: [
          ['Recent trends in telecommunications', 'Electronics and Communication; IETE association', '20 March 2019'],
          ['Optoelectronic devices and applications', 'Electronics and Communication', '16 September 2017'],
          ['Skill development', 'Electronics and Communication', '25 September 2018'],
          ['Effective communication', 'Management', '12 July 2017'],
          ['Big Data', 'Computer Science and Engineering', '8 April 2015'],
        ],
      },
    },
  ],
  workshop: [
    listSection('Workshop and training archive', [
      'Published records may include the department, sponsor, facilitator, dates, and participant information.',
      'Upcoming sessions and registration conditions are shared through current institute announcements.',
    ]),
    {
      title: 'Selected historical workshops',
      table: {
        columns: ['Programme', 'Department / sponsor', 'Published dates'],
        rows: [
          ['Engineering Physics STTP', 'Physics; NMEICT / MHRD', '8–18 December 2015'],
          ['Digital Image Processing FDP', 'Electronics and Communication; AICTE', '16–28 November 2017'],
          ['Antenna basics and HFSS implementation', 'Electronics and Communication; GIFT', '29–30 December 2018'],
          ['Leadership and team building', 'Management', '12–13 June 2018'],
          ['Stress management', 'Management', '27–28 September 2019'],
        ],
      },
    },
  ],
  'expert-talk': [
    listSection('Faculty development and expert sessions', [
      'The record includes training and development programmes attended by faculty, including computing, mathematical tools, and engineering topics.',
      'Entries can identify the participant, programme title, venue, and dates.',
      'Use the published record for historical participation; contact the relevant department for current opportunities.',
    ]),
  ],
  conference: [
    listSection('Research conference activity', [
      'Conference participation supports paper presentation, technical exchange, and collaboration with other academic institutions.',
      'Department records may include event themes, dates, organisers, and participant information.',
      'For AGTSD-2026 details, including dates and registration information, use the dedicated conference page.',
    ]),
  ],
  startups: [
    listSection('Student and faculty entrepreneurship', [
      'The institute reports startup activity involving students and faculty, with examples spanning agriculture and technology.',
      'The published startup register may identify a venture, product area, mentor, participants, and support organisation.',
      'Funding, incubation, and policy requirements vary; use the current startup policy and contact the incubation team before applying.',
    ]),
  ],
  'incubation-center': [
    listSection('Incubation support', [
      { title: 'Idea development', text: 'Teams can develop early concepts into scoped projects with technical and business guidance.' },
      { title: 'Facilities and mentoring', text: 'The centre describes access to workspace, connectivity, laboratory resources, and mentoring for selected activities.' },
      { title: 'Institutional recognition', text: 'GIFT is listed as a Host Institute / Business Incubator under the Ministry of MSME scheme.' },
    ]),
  ],
  'code-of-ethics-for-research': [
    listSection('Responsible research practice', [
      'Plan and report research honestly, with accurate attribution and transparent methods.',
      'Protect participants, data, and confidential information where applicable.',
      'Disclose conflicts of interest and seek appropriate review before beginning regulated research.',
      'Use the current institute policy and applicable regulatory guidance for formal requirements.',
    ]),
  ],
  'institutional-ethics-committee': [
    listSection('Ethical review pathway', [
      'Determine whether a proposed study requires review before data collection or participant recruitment.',
      'Prepare the protocol, participant information, consent materials, and data-protection plan for review.',
      'Begin the reviewed activity only after receiving the required approval and follow any continuing-review conditions.',
    ]),
  ],
  'research-advisory-committee': [
    listSection('Research planning and review', [
      'The committee supports coordination of research priorities and institutional research development.',
      'Discussion areas can include project proposals, facilities, collaborations, publications, and research progress.',
      'For current membership, meeting schedules, or submission procedures, consult the official institute office.',
    ]),
  ],
  ipr: [
    listSection('Intellectual property guidance', [
      'Record the contributors and development history of an invention, design, software, or other research output.',
      'Seek institutional guidance before public disclosure when a protection filing may be appropriate.',
      'The institute’s IPR policy and applicable Indian law govern ownership, filing, and use.',
    ]),
  ],
  'capacity-building-skill-enhancement': [
    listSection('Skill development areas', [
      'Communication, presentation, teamwork, and professional conduct.',
      'Technical practice aligned with the student’s programme and career goals.',
      'Aptitude, interview preparation, and workplace problem solving.',
      'Participation and current schedules should be confirmed with the training and placement office.',
    ]),
  ],
  'corporate-connections': [
    listSection('Industry engagement', [
      { title: 'Recruitment', text: 'Employers can coordinate eligible campus recruitment activities with the placement office.' },
      { title: 'Academic interaction', text: 'Guest sessions, technical workshops, and project discussions connect industry needs with classroom learning.' },
      { title: 'Collaboration', text: 'Internships and applied projects can provide structured opportunities for students and external organisations.' },
    ]),
  ],
  internships: [
    listSection('Internship preparation', [
      { title: 'Published B.Tech framework', text: 'The institute page describes a cumulative target of 600–700 internship hours, including full-time summer periods or an approved part-time equivalent.' },
      { title: 'After first year', text: 'Published options include training at another institution, institute-led skills training, incubation or innovation work, a departmental laboratory, or supervised consultancy and research activity.' },
      { title: 'Later-year pathways', text: 'The listed categories include innovation and IPR, industry or public-sector projects, rural development work, and NSQF-aligned skill courses.' },
      { title: 'Assessment', text: 'The published framework allocates marks across internal and external guidance, the written report, and a presentation with viva.' },
      { title: 'Confirm before starting', text: 'The rules are subject to the applicable university and current institute requirements. Get approval for the activity, supervisor, dates, and documentation before beginning.' },
    ]),
  ],
  recruiters: [
    listSection('Recruitment coordination', [
      { title: 'Employer information', text: 'Share organisation details, role descriptions, eligibility criteria, location, and compensation information with the placement team.' },
      { title: 'Campus process', text: 'Coordinate the recruitment calendar, student communication, shortlisting, assessments, interviews, and offer updates.' },
      { title: 'Historical recruiter archive', text: 'The original site lists past campus activity with employers including TCS, Wipro, IBM, Cognizant, Paytm, Decathlon, and Federal Bank; this historical list is not a current placement commitment.' },
      { title: 'Current engagement', text: 'Contact the placement office to confirm the present student pool and recruitment schedule.' },
    ]),
  ],
  'employer-feedback': [
    listSection('Employer feedback cycle', [
      'Feedback can address technical foundations, communication, teamwork, adaptability, and professional conduct.',
      'The institute can use employer observations to review training priorities and programme support.',
      'Share feedback with the placement office so it can be routed to the appropriate academic team.',
    ]),
  ],
  'examination-notices': [
    listSection('Checking examination information', [
      'Confirm the programme, semester, examination type, and admission batch shown on the notice.',
      'Check for revised schedules or corrections before making travel or accommodation arrangements.',
      'Follow the instructions and deadlines stated by GIFT and the applicable affiliating university.',
    ]),
  ],
  'degree-certificates': [
    listSection('Certificate and academic-record guidance', [
      'Use the programme-specific published lists to check the relevant graduation record.',
      'Keep the student name, registration or roll number, programme, and passing year available when contacting the academic office.',
      'For collection, correction, or replacement procedures, confirm the current requirements directly with the institute.',
    ]),
  ],
  'tender-tender-idea-lab': [
    listSection('Tender participation checklist', [
      'Read the complete tender document, scope, eligibility, and submission instructions.',
      'Check the issue date, deadline, required forms, and any corrigenda before submitting a bid.',
      'Use the official tender document as the authority for prices, specifications, and terms.',
    ]),
  ],
  'eligibility-criteria': [
    listSection('Admission eligibility overview', [
      { title: 'Undergraduate', text: 'B.Tech, BBA, and BCA applicants should review the qualifying examination and subject requirements for their chosen programme.' },
      { title: 'Diploma', text: 'Diploma and lateral-entry routes have separate qualifying requirements.' },
      { title: 'Postgraduate', text: 'MBA, MCA, M.Tech, and M.Sc eligibility depends on the prior degree and selected specialisation.' },
      { title: 'Doctoral study', text: 'Ph.D applicants must meet the applicable postgraduate qualification and selection requirements.' },
      { title: 'Verify the admission year', text: 'The official admission brochure and current regulatory rules override general summaries; confirm exact marks and tests with GIFT.' },
    ]),
    listSection('Working-professional route (published 2026–27 guidance)', [
      'The institute’s published guidance describes employment with a registered organisation located within 75 km of the institute.',
      'It lists at least one year of regular full-time work experience.',
      'Applicants must also meet the qualification used for lateral entry in the applicable AICTE handbook.',
      'These conditions are year-specific; verify the latest AICTE rules and institute admission notice before applying.',
    ]),
  ],
  'study-tours': [
    listSection('Learning beyond the classroom', [
      { title: 'Purpose', text: 'Department visits connect course concepts to working industries, public facilities, research centres, and cultural institutions.' },
      { title: 'Examples in the archive', text: 'Published visits include CTTC, NALCO, Rengali and Hirakud projects, Dhamra Port, OMFED, Parle-G, and science museums.' },
      { title: 'Planning', text: 'Visits are arranged by batch and department; current dates, permissions, and transport are shared by the institute.' },
    ]),
    {
      title: 'Selected visits from the published archive',
      text: 'These are historical examples; visit schedules vary by batch and academic year.',
      table: {
        columns: ['Batch / group', 'Visit', 'Date'],
        rows: [
          ['2019–23, first year', 'Parle-G, Planetarium, and Regional Museum of Natural History', '8 November 2019'],
          ['2019–23, first year', 'CIPET-II, Mancheswar', '23 November 2019'],
          ['2019–23, first year', 'Akshaya Patra Foundation, Cuttack', '4 December 2019'],
          ['2018–22, Agricultural Engineering', 'CAET, OUAT, Bhubaneswar', '25 October 2019'],
          ['2018–22, Civil', 'Dhamra Port, Bhadrak', '5 November 2019'],
          ['2018–22, Electrical', 'NALCO Smelter Plant, Angul', '5 February 2020'],
          ['2018–22, Computer Science', 'NALCO Smelter Plant', '7 March 2020'],
        ],
      },
    },
  ],
  'hobby-clubs': [
    listSection('Student interest groups', [
      { title: 'Regular sessions', text: 'The published page describes more than 25 clubs with weekly Thursday activities; check the current student-affairs schedule.' },
      { title: 'Creative arts', text: 'Music, dance, painting, photography, drama, animation, and fine-art activities.' },
      { title: 'Technology', text: 'Programming, software development, project work, robotics, and electronics activities.' },
      { title: 'Games and wellbeing', text: 'Chess, carrom, table tennis, cricket, football, volleyball, basketball, and yoga.' },
      { title: 'Participation', text: 'The original programme describes regular weekly club sessions. Ask the student-affairs team for the current schedule and sign-up process.' },
    ]),
  ],
  '24x7-medical-facility': [
    listSection('Campus health support', [
      { title: 'Dispensary', text: 'On-campus support is described for first aid and routine health needs, with medical staff and a pharmacist.' },
      { title: 'Emergency response', text: 'The institute describes emergency transport and referral to an authorised hospital when additional care is needed.' },
      { title: 'Preventive health', text: 'Health-check and blood-donation camps are part of the published campus health activities.' },
      { title: 'Current arrangements', text: 'Contact the hostel warden or institute office for current hours, emergency contacts, and available services.' },
    ]),
  ],
  'state-of-the-art-laboratories': [
    listSection('Teaching and practical facilities', [
      { title: 'Computer', text: '6 computer laboratories.' },
      { title: 'Mechanical', text: '7 mechanical laboratories.' },
      { title: 'Civil and agriculture', text: '4 civil laboratories and 3 agriculture laboratories.' },
      { title: 'Electrical and electronics', text: '3 electrical laboratories and 4 electronics laboratories.' },
      { title: 'Basic sciences', text: 'Separate Physics, Chemistry, and English laboratory spaces are listed.' },
      { title: 'Learning use', text: 'Practical sessions and selected additional experiments support the approved programme curriculum.' },
    ]),
  ],
  'digital-library': [
    listSection('Library and digital learning', [
      { title: 'Collection', text: 'The institute describes a collection of more than 33,000 books and subscriptions to journals and periodicals.' },
      { title: 'Study space', text: 'A reading room and Scholar Cell provide dedicated spaces for individual study and deeper subject exploration.' },
      { title: 'Digital access', text: 'Networked computers support academic access to online journals, databases, and learning resources.' },
      { title: 'Use and support', text: 'Library staff can advise on access, borrowing, opening times, and currently available databases.' },
    ]),
  ],
  'twin-city-transportation': [
    listSection('Campus transport', [
      { title: 'Daily commute', text: 'The published service operates college buses from Bhubaneswar and nearby Twin City locations.' },
      { title: 'Route coverage', text: 'Listed corridors include Rasulgarh, Dumduma, Lingaraj, Patia, Vani Vihar, Delta Square, Kalinga Nagar, and Cuttack Badambadi.' },
      { title: 'Other uses', text: 'Transport is also used for approved study tours, industry visits, and recruitment activities.' },
      { title: 'Before travelling', text: 'Routes and timings can change. Confirm the current pickup points, schedule, and fee with the transport office.' },
    ]),
    {
      title: 'Published route corridors',
      text: 'The institute lists eight routes from Bhubaneswar and Cuttack. These abbreviated corridors are not a live timetable.',
      table: {
        columns: ['Bus', 'Route landmarks'],
        rows: [
          ['1', 'Rasulgarh, Kalpana, AG Square, Governor House, OUAT, Fire Station.'],
          ['2', 'CRP, Rental, Jagannath Vihar, Rajadhani College, Dumduma.'],
          ['3', 'Lingaraj, Tankapani, Mausima, Forest Park, Pokhariput, Khandagiri.'],
          ['4', 'KIIT Square, Patia, Damana, Niladri Vihar, Jayadev Vihar, CRP.'],
          ['5', 'VSS Nagar, Vani Vihar, Ram Mandir, Master Canteen, Acharya Vihar.'],
          ['6', 'Delta Square.'],
          ['7', 'Kalinga Nagar.'],
          ['8', 'Cuttack Badambadi.'],
        ],
      },
    },
  ],
  'bio-metric-attendance-and-cctv-surveillance': [
    listSection('Campus systems', [
      { title: 'Attendance', text: 'Biometric records support attendance administration for students and staff.' },
      { title: 'Surveillance', text: 'The institute describes CCTV coverage in shared campus areas, classrooms, and laboratories as part of campus security.' },
      { title: 'Privacy and conduct', text: 'Use of these systems is subject to institute rules and applicable privacy requirements; contact the administration for policy details.' },
    ]),
  ],
  'right-to-information-cell': [
    listSection('Submitting an information request', [
      'Describe the records sought as clearly as possible and include the relevant period or department.',
      'Submit the request through the currently notified institute or statutory channel.',
      'The institute page states the usual response period as 30 days, or 48 hours for information concerning life or liberty.',
      'An appeal may be made to an officer senior to the Public Information Officer.',
      'Contact principal@gift.edu.in for the institute’s current submission details; statutory rules govern formal requests.',
    ]),
  ],
  'scholars-cell': [
    listSection('Research-scholar support', [
      { title: 'Library-based support', text: 'The institute describes the Scholar’s Cell as a separate unit within the library with Wi-Fi access for research and advanced study.' },
      { title: 'Research guidance', text: 'The cell’s stated aims include sharing funding information, supporting fellowship processes, and monitoring scholar progress.' },
      { title: 'Research culture', text: 'Faculty and students are encouraged to build research awareness and collaborate across subject areas.' },
      { title: 'Doctoral information', text: 'Use the Ph.D pages for current admissions, supervisor arrangements, and formal academic requirements.' },
    ]),
  ],
  'internal-complaint-committee': [
    listSection('Respectful and safe campus', [
      'The committee provides a channel for workplace and campus complaints within its notified remit.',
      'Reports should include the incident, relevant dates, and a safe way to contact the complainant.',
      'Confidentiality and fair process should be followed in handling a complaint.',
      'For urgent danger or medical needs, contact emergency services or the institute duty officer first.',
    ]),
  ],
  'sc-st-students-cell': [
    listSection('Support and grievance route', [
      'The cell addresses academic and non-academic concerns relating to discrimination or harassment.',
      'Students may contact the Principal by email or use the institute’s listed complaint channels.',
      'The institute states that anonymity is maintained during complaint review where possible.',
      'Use the latest official committee notice for member names and contact procedures.',
    ]),
  ],
  'student-counselling-cell': [
    listSection('Student support', [
      'Students can seek help with academic adjustment, stress, personal challenges, and wellbeing concerns.',
      'A student may request a confidential conversation with the designated counsellor or student-affairs team.',
      'For urgent medical or safety concerns, use the campus emergency contact route rather than waiting for an appointment.',
    ]),
  ],
  'career-counselling-cell': [
    listSection('Career exploration', [
      { title: 'Individual review', text: 'The published process includes a strengths-and-development review and discussion of suitable career directions.' },
      { title: 'Department mentor', text: 'Students are connected with a faculty member from the relevant department based on their career interests.' },
      { title: 'Preparation and follow-up', text: 'Technical discussions and personal interviews help students set goals; observations are recorded for later review.' },
      { title: 'Start early', text: 'The institute describes counselling beginning in the first year through the Self Development and Placement cell.' },
    ]),
  ],
  'entrepreneurship-development-cell': [
    listSection('From interest to enterprise', [
      'Build awareness of entrepreneurship, problem discovery, and customer needs.',
      'Develop an initial concept with a team, mentor, and practical validation plan.',
      'Connect promising ideas to the institute’s incubation resources and applicable startup policy.',
    ]),
  ],
  'loan-and-scholarship': [
    listSection('Financial-aid guidance', [
      { title: 'Government schemes', text: 'The institute page lists Prerana for eligible SC/ST/OBC students, Medhabruti, and state schemes such as e-Kalyan. Scheme rules are set by the relevant authority.' },
      { title: 'Institute merit waivers', text: 'Published B.Tech waivers use 12th-standard mark bands. Continuation conditions include attendance and CGPA thresholds; see the Admission Scholarship page for the listed bands.' },
      { title: 'Loan planning', text: 'Education loans require repayment. Compare lender interest, fees, repayment start, collateral, and co-applicant requirements before accepting an offer.' },
      { title: 'Application support', text: 'The original page identifies a scholarship cell in Room 401 and describes an October–December application period; confirm current dates and location with GIFT.' },
    ]),
  ],
  'national-service-scheme-nss': [
    listSection('Community participation', [
      { title: 'Local unit history', text: 'The published GIFT NSS profile describes a unit established in 2015 with 400 volunteers.' },
      { title: 'Neighbouring communities', text: 'The profile names Gramadiha, Gangapada, Gamei, Pitapali, and Bhatkuri as nearby villages served by activities.' },
      { title: 'Activity examples', text: 'Reported work includes school computer-awareness sessions, campus tree planting, and community service.' },
      { title: 'Current participation', text: 'Contact the NSS coordinator for the current volunteer intake and activity calendar.' },
    ]),
  ],
  'aqar-2021-2022': [
    listSection('Annual quality assurance report', [
      'The AQAR evidence set is organised around institutional quality criteria and supporting documents.',
      'Published attachments include teaching-learning records, research evidence, student feedback, facilities, governance, and best-practice material.',
      'Each linked file is an evidence item; the official report and its attachments should be read together.',
    ]),
  ],
  'program-assessment-committee': [
    listSection('Assessment and improvement cycle', [
      'Review programme outcomes and course outcomes against the approved curriculum.',
      'Collect assessment evidence from examinations, assignments, projects, and practical work.',
      'Discuss gaps with the academic team and record follow-up actions for continuous improvement.',
    ]),
  ],
  'annual-report': [
    listSection('Annual report contents', [
      'Institutional reports summarise academic activity, student development, research, facilities, and major initiatives.',
      'Use the report year printed on the document when comparing data across sessions.',
      'For current-year figures not yet published, contact the institute rather than inferring them from an earlier report.',
    ]),
  ],
  'survey-analysis-report': [
    listSection('Feedback analysis', [
      'Survey analysis groups stakeholder responses into themes relevant to teaching, facilities, support, and institutional processes.',
      'Findings are used to identify strengths and areas for follow-up.',
      'Read the survey period, respondent group, and method alongside any reported result.',
    ]),
  ],
  'stakeholders-survey': [
    listSection('Stakeholder feedback', [
      'Feedback may be gathered from students, faculty, alumni, employers, parents, and other institutional partners.',
      'Responses help identify recurring needs and inform quality-improvement actions.',
      'The survey report should be interpreted with its respondent group and academic period in view.',
    ]),
  ],
  'e-magazines': [
    listSection('Campus publications', [
      'Digital magazines collect selected institute activities, student contributions, and campus stories.',
      'Use the issue date to locate the relevant academic period.',
      'For submitting student or department content, contact the editorial or student-affairs team.',
    ]),
  ],
  'student-handbook': [
    listSection('Student handbook use', [
      'The handbook is a downloadable student reference; review the version date before using it.',
      'Use it to locate student procedures, conduct guidance, and campus support information.',
      'For current academic rules or an interpretation, check the latest notice or contact the responsible institute office.',
    ]),
  ],
  'employee-handbook': [
    listSection('Employee handbook use', [
      'The published handbook is accompanied by staff forms, including joining, leave, attendance, and proctoring records.',
      'Use the correct current form and route it through the applicable department or administration office.',
      'Confirm the latest version before relying on a process or policy.',
    ]),
  ],
  'faculty-details': [
    listSection('Finding academic contacts', [
      'Faculty are organised by academic department and programme area.',
      'For a course or research question, contact the relevant department office and include the programme and semester.',
      'Staff assignments and contact information can change; ask GIFT for the current directory.',
    ]),
  ],
  'form-16': [
    listSection('Employee tax document', [
      'Form 16 is an employee tax certificate issued where applicable under Indian income-tax rules.',
      'Employees should verify the assessment year, PAN details, and employer information on the issued certificate.',
      'For a reissue or correction, contact the institute accounts or HR office through its current official channel.',
    ]),
  ],
  'basic-science-humanities': [
    listSection('Foundation learning', [
      'The department supports programmes with mathematics, physics, chemistry, communication, and humanities learning.',
      'Foundational subjects help students build analytical methods and communicate technical ideas.',
      'Course-specific content and assessments are defined by the current syllabus for each programme.',
    ]),
  ],
}

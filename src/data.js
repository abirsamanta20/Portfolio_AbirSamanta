// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  email: 'abirsamanta953@gmail.com',
  phone: '+91 89720 22507',
  phoneHref: 'tel:+918972022507',
  location: 'Newtown, Kolkata, West Bengal',
  linkedin: 'https://www.linkedin.com/in/abir-samanta-32a383238/',
  github: 'https://github.com/abirsamanta20',
  leetcode: 'https://leetcode.com/u/Abirsamanta20',
  resume: 'Abir-Samanta-Resume.pdf',
}

// Topics to choose from in the contact form.
export const topics = ['Test Documentation','Test Manual', 'Test Automation', 'Functional requirements', 'Bug hunting', 'Data validation', 'EDI and Excel', 'Front-end work', 'Visual design', 'Job opening','Other']

// The introduction at the top of the page.
export const intro = {
  name: 'Abir Samanta',
  position: 'QA Engineer',
  focus: ['Functional requirements', 'Test automation', 'Defect tracking', 'Data validation', 'EDI and Excel conversion', 'Front-end design'],
  since: '2023-12', // start of the current job; years are counted from here
  company: 'GB Tech Service',
  business: 'a TPA for group insurance in the USA',
  tools: 'Playwright and Cypress',
  certified: 'ISTQB certified',
}

export const nav = [
  ['work', 'Experience'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['education', 'Education'],
  ['contact', 'Contact'],
]

export const ticker = ['Cypress', 'Selenium', 'Playwright', 'Robot Framework', 'Python', 'JavaScript', 'MySQL','MongoDB', 'Email marketing', 'Jira']

// The results section. Durations are worked out from the dates.
export const impact = {
  career: [
    { role: 'Software Engineer', company: 'ASP OL Media', from: '2023-07', to: '2023-12' }, // `to` is the month after the last one
    { role: 'QA Engineer', company: 'GB Tech Service', from: '2023-12' },
  ],
  bugs: 350,
  websites: 3,
  portals: 1, // one portal with an admin side and a member side
  milestone: { before: 20, now: 90, text: 'Test coverage and efficiency across new web portals at GB Tech Service.' },
  // Work at ASP OL Media. The item with `gain` is shown as a number, the others as drawings.
  asp: [
    { art: 'web', name: 'Web pages', text: 'Designed and developed multiple pages.', tools: 'HTML, CSS, Bootstrap' },
    { art: 'ui', name: 'UI fixes', text: 'Fixed UI issues and helped colleagues clear bugs quickly.' },
    { art: 'tests', name: 'Test plans', text: 'Plans and scripts for the company website that raised test coverage and efficiency by 40%.', gain: 40 },
    { art: 'email', name: 'Email templates', text: 'Developed templates for email campaigns.', tools: 'Unlayer, Mailchimp, Klaviyo, Beefree' },
  ],
  steps: [
    { name: 'Define', text: 'Functional requirements, end to end.', tools: 'Requirement documents' },
    { name: 'Plan', text: 'Test strategy, plans, scenarios and cases.', tools: 'Test documents' },
    { name: 'Test', text: 'By hand first, then automated scripts.', tools: 'Playwright, Cypress, Selenium' },
    { name: 'Log', text: 'Every defect tracked and reported clearly.', tools: 'Jira' },
    { name: 'Validate', text: 'Queries and EDI checks that prove the data is right.', tools: 'SQL, MongoDB, Python' },
    { name: 'Report', text: 'Weekly and monthly results, automated.', tools: 'Excel macros' },
  ],
}

// Duties are [title, text, drawing]. The drawings are in Experience.jsx.
export const jobs = [
  {
    company: 'GB Tech Service Pvt Ltd',
    about: 'A service-based TPA (third-party administrator) company for group insurance in the USA.',
    role: 'QA Engineer',
    dates: 'Dec 2023 – Present',
    from: '2023-12',
    place: 'Kolkata, West Bengal',
    groups: [
      ['Test automation', 'Build and maintain Cypress scripts in JavaScript and Selenium scripts in Python and Robot Framework, with data-driven frameworks that cover many scenarios.', 'automation'],
      ['Front-end design', 'Worked on the front end of three live office websites: Nexcaliber, the BBI enrollment microsite and the GB Tech Service company site.', 'frontend'],
      ['Test design', 'Write the full set of test documents: strategy, plans, scenarios, cases and project learning documents for each stage of testing.', 'documents'],
      ['Defect tracking', 'Found over 350 website bugs in the first 6 months, each one tracked and reported in Jira.', 'bugs'],
      ['Data validation', 'Write and run SQL and MongoDB queries by hand to check that the data is right.', 'data'],
      ['End-to-end functional requirements', 'Handle the full functionality of 3 websites and 1 enrollment portal, admin and member: requirements, testing, defects, data validation, EDI and Excel conversion, and reporting.', 'requirements'],
      ['EDI and Excel conversion', 'Built Python tooling that extracts all the data from an EDI file into Excel, then converts it back to EDI.', 'edi'],
      ['Reporting', 'Automate data entry, analysis and weekly and monthly reports with Excel macros.', 'reports'],
      ['Visual design', 'Create presentations, marketing materials and product brochures in Canva.', 'design'],
    ],
  },
  {
    company: 'ASP OL Media Pvt Ltd',
    role: 'Software Engineer',
    dates: 'Jul 2023 – Nov 2023',
    from: '2023-07',
    to: '2023-12', // the month after the last one
    place: 'Pune, Maharashtra',
    groups: [
      ['Web pages', 'Designed and developed multiple web pages with HTML, CSS and Bootstrap.'],
      ['UI fixes', 'Fixed UI issues and helped colleagues clear bugs quickly.'],
      ['Test plans', 'Designed test plans and scripts for the company website, raising coverage and efficiency by 40%.'],
      ['Email templates', 'Developed email templates with Unlayer, Mailchimp, Klaviyo and Beefree.'],
    ],
  },
]

// Each skill is [name, logo]. Logos are SVG files in src/assets/logos.
export const skills = [
  {
    name: 'Testing',
    tone: 't-peach',
    items: [
      ['Cypress', 'cypress'],
      ['Selenium', 'selenium'],
      ['Playwright', 'playwright'],
      ['Robot Framework', 'robot-framework'],
      ['Data-driven testing', 'data-driven'],
      ['Functional requirements', 'requirements'],
      ['Defect tracking', 'defects'],
      ['Jira', 'jira'],
    ],
  },
  {
    name: 'Languages',
    tone: 't-sky',
    items: [
      ['Python', 'python'],
      ['JavaScript', 'javascript'],
      ['HTML', 'html'],
      ['CSS', 'css'],
    ],
  },
  {
    name: 'Data',
    tone: 't-blue',
    items: [
      ['MySQL', 'mysql'],
      ['MongoDB', 'mongodb'],
      ['MongoDB Compass', 'compass'],
      ['Data validation', 'validation'],
      ['EDI to Excel', 'edi'],
      ['Excel macros', 'macros'],
    ],
  },
  {
    name: 'Email marketing',
    tone: 't-coral',
    items: [
      ['Mailchimp', 'mailchimp'],
      ['Klaviyo', 'klaviyo'],
      ['Unlayer', 'unlayer'],
      ['Beefree', 'beefree'],
    ],
  },
  {
    name: 'Insurance',
    tone: 't-white',
    items: [
      ['Group insurance (USA)', 'insurance'],
      ['TPA', 'tpa'],
      ['Benefits enrollment', 'enrollment'],
    ],
  },
  {
    name: 'Design and tools',
    tone: 't-slate',
    items: [
      ['Figma', 'figma'],
      ['Canva', 'canva'],
      ['VS Code', 'vscode'],
      ['Sublime Text', 'sublime-text'],
      ['Microsoft Office', 'office'],
    ],
  },
]

// Live client and company sites. `image` is a file in the public folder;
// leave it out to show the drawn cover instead.
export const sites = [
  {
    title: 'Nexcaliber',
    url: 'https://www.nexcaliber.com/',
    image: 'sites/nexcaliber.webp',
    text: 'Website for a company that helps employers manage self-funded health plans, with eligibility checks, claim status and provider search.',
  },
  {
    title: 'BBI enrollment microsite',
    url: 'https://bbi-microsite.enrollment.nexcaliber.com/',
    image: 'sites/bbi.webp',
    text: 'Annual enrollment site where Brookshire Brothers employees explore their benefits and sign up for health cover.',
  },
  {
    title: 'GB Tech Service',
    url: 'https://www.gbtechservice.com/',
    image: 'sites/gbtech.webp',
    text: 'Company website for GB Tech Service, a service-based TPA for group insurance in the USA, where I work as a QA Engineer.',
  },
]

// The enrollment portal, shown under the websites. Each side has its own login page.
export const portal = {
  title: 'Nexcaliber enrollment portal',
  text: 'Group insurance enrollment for the USA, in one portal with two sides. I handle its full functionality at work, from the first requirement to the final report.',
  duties: ['Functional requirements', 'Test documents', 'Testing', 'Defect management', 'Data validation', 'Reports', 'Front-end design'],
  sides: [
    { title: 'Admin', url: 'https://admin.enrollment.nexcaliber.com/login', image: 'sites/portal-admin.webp', alt: 'Admin portal login page', text: 'Where administrators sign in.' },
    { title: 'Member', url: 'https://member.enrollment.nexcaliber.com/login', image: 'sites/portal-member.webp', alt: 'Member portal start screen', text: 'Where members sign in.' },
  ],
}

export const projects = [
  {
    art: 'expense',
    title: 'Expense tracker',
    text: 'Records expenses in real time, sorts them into categories and tracks them against a budget, so spending is easy to see.',
    stack: ['Angular', 'Node.js', 'PHP', 'MySQL', 'JavaScript'],
  },
  {
    art: 'campus',
    title: 'University management system',
    text: 'One website for online admissions, program management, library services, placement information and a campus overview.',
    stack: ['React', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    art: 'schedule',
    title: 'Class and exam scheduler',
    text: 'Generates timetables automatically and resolves clashes, so classes and exams stop competing for the same slot.',
    stack: ['JavaScript', 'MySQL', 'HTML', 'CSS'],
  },
]

export const education = [
  { title: 'Master of Computer Applications', place: 'Brainware University, Kolkata', dates: '2021 – 2023', grade: '91.97%' },
  { title: 'Bachelor of Computer Applications', place: 'Prabhat Kumar College, Contai (Vidyasagar University)', dates: '2018 – 2021', grade: '78.98%' },
  { title: 'Higher Secondary, Science', place: 'Dasagram Satishchandra Sarbarthasadhak Sikshasadan', dates: '2016 – 2018', grade: '76.60%' },
  { title: 'Secondary Education', place: 'Manoharpur Bandhab High School (H.\u00a0S.)', dates: '2010 – 2016', grade: '55.71%' },
]

export const certifications = [
  { short: 'ISTQB®', title: 'Certified Tester, Foundation Level (v4.0)', by: 'iSQI Group', date: 'August 2026', id: '26-CTFL 4-280616-12', lead: true },
  { title: 'Oracle Certified Foundations Associate', by: 'Oracle University', date: 'March 2023', icon: 'database' },
  { title: 'Amazon Web Services (AWS)', by: 'WebGuru Infosystem, Kolkata', date: 'August 2023', icon: 'cloud' },
  { title: 'Data Science Bootcamp', by: 'Brainware University', date: 'July 2022', icon: 'data' },
]

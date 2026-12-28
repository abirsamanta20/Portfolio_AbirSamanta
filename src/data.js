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

// The introduction at the top of the page.
export const intro = {
  name: 'Abir Samanta',
  position: 'QA Engineer',
  focus: ['Test automation', 'Bug tracking', 'Data validation', 'Front-end development'],
  since: '2023-12', // start of the current job; years are counted from here
  company: 'GB Tech Service',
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

export const ticker = ['Cypress', 'Selenium', 'Playwright', 'Robot Framework', 'Python', 'JavaScript', 'MongoDB', 'MySQL', 'Jira']

// The results section. Durations are worked out from the dates.
export const impact = {
  career: [
    { role: 'Software Engineer', company: 'ASP OL Media', from: '2023-07', to: '2023-12' }, // `to` is the month after the last one
    { role: 'QA Engineer', company: 'GB Tech Service', from: '2023-12' },
  ],
  bugs: 350,
  portals: 4,
  milestone: { before: 20, now: 90, text: 'Test coverage and efficiency across new web portals at GB Tech Service.' },
  // Work at ASP OL Media. The item with `gain` is shown as a number, the others as drawings.
  asp: [
    { art: 'web', name: 'Web pages', text: 'Designed and developed multiple pages.', tools: 'HTML, CSS, Bootstrap' },
    { art: 'ui', name: 'UI fixes', text: 'Fixed UI issues and helped colleagues clear bugs quickly.' },
    { art: 'tests', name: 'Test plans', text: 'Plans and scripts for the company website that raised test coverage and efficiency by 40%.', gain: 40 },
    { art: 'email', name: 'Email templates', text: 'Developed templates for email campaigns.', tools: 'Unlayer, Mailchimp, Klaviyo, Beefree' },
  ],
  steps: [
    { name: 'Plan', text: 'Test strategy, plans, scenarios and cases.', tools: 'Test documents' },
    { name: 'Test', text: 'By hand first, then automated scripts.', tools: 'Playwright, Cypress, Selenium' },
    { name: 'Log', text: 'Every bug tracked and reported clearly.', tools: 'Jira' },
    { name: 'Validate', text: 'Queries that prove the data is right.', tools: 'SQL, MongoDB' },
    { name: 'Report', text: 'Weekly and monthly results, automated.', tools: 'Excel macros' },
  ],
}

export const jobs = [
  {
    company: 'GB Tech Service Pvt Ltd',
    role: 'QA Engineer',
    dates: 'Dec 2023 – Present',
    place: 'Kolkata, West Bengal',
    groups: [
      ['Test automation', 'Build and maintain Cypress scripts in JavaScript and Selenium scripts in Python and Robot Framework, with data-driven frameworks that cover many scenarios.'],
      ['Front-end development', 'Worked on the front end of three live office websites: Nexcaliber, the BBI enrollment microsite and the GB Tech Service company site.'],
      ['Test design', 'Write the full set of test documents: strategy, plans, scenarios, cases and project learning documents for each stage of testing.'],
      ['Bug tracking', 'Found over 350 website bugs in the first 6 months, each one tracked and reported in Jira.'],
      ['Data validation', 'Write and run SQL and MongoDB queries by hand to check that the data is right.'],
      ['EDI and Excel conversion', 'Built Python tooling that extracts all the data from an EDI file into Excel, then converts it back to EDI.'],
      ['Reporting and requirements', 'Automate data entry, analysis and weekly and monthly reports with Excel macros. Wrote functional requirements for 2 web pages.'],
      ['Visual design', 'Create presentations, marketing materials and product brochures in Canva.'],
    ],
  },
  {
    company: 'ASP OL Media Pvt Ltd',
    role: 'Software Engineer',
    dates: 'Jul 2023 – Nov 2023',
    place: 'Pune, Maharashtra',
    groups: [
      ['Web pages', 'Designed and developed multiple web pages with HTML, CSS and Bootstrap.'],
      ['UI fixes', 'Fixed UI issues and helped colleagues clear bugs quickly.'],
      ['Test plans', 'Designed test plans and scripts for the company website, raising coverage and efficiency by 40%.'],
      ['Email templates', 'Developed email templates with Unlayer, Mailchimp, Klaviyo and Beefree.'],
    ],
  },
]

export const skills = [
  { name: 'Testing', items: ['Cypress', 'Selenium', 'Playwright', 'Robot Framework', 'Data-driven testing', 'Jira'] },
  { name: 'Languages', items: ['Python', 'JavaScript', 'HTML', 'CSS'] },
  { name: 'Data', items: ['MySQL', 'MongoDB', 'MongoDB Compass', 'Excel macros'] },
  { name: 'Design and tools', items: ['Figma', 'Canva', 'VS Code', 'Sublime Text', 'Microsoft Office'] },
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
    text: 'Company website for GB Tech Service, where I work as a QA Engineer.',
  },
]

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
  { title: 'Secondary Education', place: 'Manoharpur Bandhab High School (H. S.)', dates: '2010 – 2016', grade: '55.71%' },
]

export const certifications = [
  { title: 'ISTQB Certified Tester, Foundation Level (CTFL)', by: 'iSQI', date: 'August 2026', lead: true },
  { title: 'Oracle Certified Foundations Associate', by: 'Oracle University', date: 'March 2023' },
  { title: 'Amazon Web Services (AWS)', by: 'WebGuru Infosystem, Kolkata', date: 'August 2023' },
  { title: 'Data Science Bootcamp', by: 'Brainware University', date: 'July 2022' },
]

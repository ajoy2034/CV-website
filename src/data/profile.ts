export interface ProfileData {
  name: string;
  headline: string;
  subtitle: string;
  location: string;
  email: string;
  phone: string;
  linkedinUrl: string;
  linkedinLabel: string;
  address: string;
  portraitUrl: string;
  cvUrl: string;
  objective: string;
}

export interface KeyMetric {
  value: string;
  label: string;
  context: string;
}

export interface WorkItem {
  id: string;
  kind: 'Research' | 'Project';
  title: string;
  organization: string;
  year: string;
  durationOrScope: string;
  supervisor?: string;
  projectTitle?: string;
  method?: string;
  sampleSize?: string;
  summary: string;
  highlights: string[];
}

export type LeadershipCategory = 'all' | 'campus' | 'community';

export interface LeadershipItem {
  id: string;
  role: string;
  organization: string;
  category: Exclude<LeadershipCategory, 'all'>;
  categoryLabel: string;
  impact?: string;
  description: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  meta: string;
  year: string;
  score: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
}

export interface ReferenceItem {
  name: string;
  title: string;
  department: string;
  email: string;
}

export const PROFILE: ProfileData = {
  name: 'Ajoy Saha',
  headline: 'Sales, marketing, and consumer research.',
  subtitle: 'BBA in Marketing · University of Barishal',
  location: 'Barishal, Bangladesh',
  email: 'ajoys2034@gmail.com',
  phone: '01516-565022',
  linkedinUrl: 'https://linkedin.com/in/ajoy-saha',
  linkedinLabel: 'linkedin.com/in/ajoy-saha',
  address: 'Shere-Bangla Hall, University of Barishal, Barishal, Bangladesh',
  portraitUrl: `${import.meta.env.BASE_URL}assets/ajoy_portrait.jpg`,
  cvUrl: `${import.meta.env.BASE_URL}assets/aistudio/AJOY_SAHA_f61793c9.pdf`,
  objective:
    'To build a career in sales and marketing, applying my academic knowledge in marketing, research experience, communication, and interpersonal skills to strengthen customer relationships, identify market opportunities, achieve business objectives, and contribute to organizational growth.',
};

export const KEY_METRICS: KeyMetric[] = [
  {
    value: '3.60',
    label: 'BBA CGPA',
    context: 'Major in Marketing, 2024',
  },
  {
    value: '2',
    label: 'UGC-Funded Studies',
    context: 'Research Assistant, 2025–2026',
  },
  {
    value: '850+',
    label: 'Survey Respondents',
    context: 'Across quantitative PLS-SEM studies',
  },
  {
    value: '1,300+',
    label: 'Community & Event Reach',
    context: 'Campus & humanitarian leadership',
  },
];

export const RESEARCH_EXPERIENCE: WorkItem[] = [
  {
    id: 'ugc-sdg-2026',
    kind: 'Research',
    title: 'Research Assistant, UGC-Funded Research Project',
    organization: 'Department of Marketing, University of Barishal',
    year: '2026',
    durationOrScope: '3 months',
    supervisor: 'Assisting Dr. Sharmin Sultana, Associate Professor',
    projectTitle:
      'From Awareness to Action: Examining the Drivers of SDG Initiative Readiness among University Students in Bangladesh.',
    method: 'Quantitative Survey · PLS-SEM',
    sampleSize: '~300 university students',
    summary:
      'Contributed to a quantitative study examining the key drivers of SDG initiative readiness among university students in Bangladesh.',
    highlights: [
      'Collected survey data from around 300 university students.',
      'Assisted with literature review and structured survey data collection.',
      'Supported PLS-SEM statistical analysis and final report preparation.',
    ],
  },
  {
    id: 'ugc-ercb-2025',
    kind: 'Research',
    title: 'Research Assistant, UGC-Funded Research Project',
    organization: 'Department of Marketing, University of Barishal',
    year: '2025',
    durationOrScope: '3 months',
    supervisor: 'Assisting Tasmin Jahan, Assistant Professor',
    projectTitle:
      'Fostering Environmentally Responsible Consumer Behavior among Young Adults in Bangladesh: The Role of Environmental Education, Perceived Consumer Effectiveness, Social Pressure, and Government Action.',
    method: 'Quantitative Survey · PLS-SEM',
    sampleSize: '~300 respondents',
    summary:
      'Contributed to a quantitative study investigating how environmental education, perceived consumer effectiveness, social pressure, and government action shape young adults’ environmentally responsible consumer behavior.',
    highlights: [
      'Collected survey data from around 300 respondents.',
      'Assisted with literature review, survey administration, and data preparation.',
      'Supported PLS-SEM analysis and final report preparation under faculty supervision.',
    ],
  },
];

export const PROJECTS: WorkItem[] = [
  {
    id: 'green-purchase-study',
    kind: 'Project',
    title: 'Green Purchase Behavior and Consumer Well-Being',
    organization: 'Academic Quantitative Research Study',
    year: 'Independent Study',
    durationOrScope: 'Consumer Behavior',
    projectTitle:
      'An Integrated Study of Ecological Value, Environmental Ethics, Religious Beliefs, and Attitudinal Ambivalence.',
    method: 'Statistical Modeling (PLS-SEM)',
    sampleSize: '250 respondents',
    summary:
      'Designed and conducted a quantitative research study on green consumer behavior in Bangladesh, applying statistical modeling to evaluate sustainable purchasing decisions.',
    highlights: [
      'Designed the research framework and survey instrument for green consumer behavior in Bangladesh.',
      'Collected and analyzed survey data from 250 respondents.',
      'Applied PLS-SEM statistical modeling to evaluate consumer decision-making around sustainable purchasing.',
    ],
  },
  {
    id: 'smc-tvc-campaign',
    kind: 'Project',
    title: 'TV Commercial Creation — SMC Beverage',
    organization: 'Course Project on Advertising & PR',
    year: 'Course Project',
    durationOrScope: 'Advertising & PR',
    method: 'Creative Strategy · Storytelling',
    summary:
      'Created a television commercial (TVC) concept for SMC Beverage centered on Ramadan Iftar themes and emotional storytelling.',
    highlights: [
      'Developed the Ramadan Iftar-themed TV commercial concept for SMC Beverage.',
      'Focused creative direction on emotional storytelling and culturally resonant messaging.',
      'Collaborated on content creation and messaging to enhance audience engagement and brand appeal.',
    ],
  },
];

export const LEADERSHIP_ITEMS: LeadershipItem[] = [
  {
    id: 'persona-workshop',
    role: 'Team Leader',
    organization: 'Customer Persona Development Workshop',
    category: 'campus',
    categoryLabel: 'Campus & Strategy',
    impact: '6-member team',
    description:
      'Led a six-member team to develop customer personas and an insight-driven presentation as part of academic coursework.',
  },
  {
    id: 'case-study-group',
    role: 'Member',
    organization: 'Marketing Case Study Group',
    category: 'campus',
    categoryLabel: 'Campus & Strategy',
    impact: '20+ peers & faculty',
    description:
      'Evaluated multiple real-world marketing scenarios and developed strategic solutions, presenting recommendations to a panel of more than twenty peers and faculty.',
  },
  {
    id: 'bu-marketing-assoc',
    role: 'Executive Member',
    organization: 'Barishal University Marketing Association',
    category: 'campus',
    categoryLabel: 'Campus & Strategy',
    impact: '400+ participants',
    description:
      'Assisted in organizing multiple marketing fests, Iftar parties, and sports events by coordinating logistics, managing vendors, and engaging over 400 participants.',
  },
  {
    id: 'lakshmipur-assoc',
    role: 'Vice President',
    organization: 'Lakshmipur Zilla Student Association',
    category: 'campus',
    categoryLabel: 'Campus & Strategy',
    impact: '100+ participants',
    description:
      'Managed multiple welcoming and farewell programs, sports events, and picnics by coordinating teams and planning activities for over 100 participants.',
  },
  {
    id: 'red-crescent',
    role: 'Member',
    organization: 'Red Crescent Youth',
    category: 'community',
    categoryLabel: 'Community & Relief',
    impact: '500+ beneficiaries',
    description:
      'Contributed to relief distribution, disaster awareness initiatives, traffic management, and polio vaccination campaigns, assisting over 500 beneficiaries.',
  },
  {
    id: 'plz-blood-bank',
    role: 'Secretary',
    organization: 'PLZ Blood Bank',
    category: 'community',
    categoryLabel: 'Community & Relief',
    impact: '300+ people impacted',
    description:
      'Directed donor campaigns, managed donor records, and coordinated blood donation drives and clothing distribution programs, positively impacting over 300 people.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Business Administration (BBA), Major in Marketing',
    institution: 'University of Barishal',
    meta: 'Major in Marketing',
    year: '2024',
    score: 'CGPA: 3.60',
  },
  {
    degree: 'Higher Secondary Certificate (HSC), Business Studies',
    institution: 'Lakshmipur Government College',
    meta: 'Comilla Board',
    year: '2020',
    score: 'GPA: 4.08',
  },
  {
    degree: 'Secondary School Certificate (SSC), Business Studies',
    institution: 'Lakshmipur Adarsh Samad Government High School',
    meta: 'Comilla Board',
    year: '2018',
    score: 'GPA: 4.00',
  },
];

export const SKILLS: SkillGroup[] = [
  {
    category: 'Technical Skills',
    items: [
      'Microsoft Office (Word, PowerPoint & Excel)',
      'Video Editing (Filmora & CapCut)',
      'Canva',
      'Social Media Content & Page Management',
    ],
  },
  {
    category: 'Professional Skills',
    items: [
      'Leadership',
      'Time Management',
      'Interpersonal Communication',
      'Teamwork',
      'Problem Solving',
      'Working Effectively Under Pressure',
    ],
  },
  {
    category: 'Languages',
    items: [
      'English — Reading & Writing: Excellent, Speaking: Intermediate',
      'Bengali — Native',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Introduction to 21st Century Skills',
    issuer: 'BYLCx',
    year: '2025',
  },
  {
    title: 'Introduction to Digital Business Skills',
    issuer: 'HP Life',
    year: '2025',
  },
  {
    title: 'Presentation & Public Speaking',
    issuer: '10 Minute School',
    year: '2025',
  },
  {
    title: 'Basic Programming with Python',
    issuer: 'EDGE: BU-CSE Digital Skills Training',
    year: '2024',
  },
  {
    title: 'First Aid',
    issuer: 'BDRCS, Lakshmipur Unit',
    year: '2019',
  },
  {
    title: 'Computer Operation',
    issuer: 'BUREAU of Manpower, Employment and Training',
    year: '2018',
  },
];

export const REFERENCES: ReferenceItem[] = [
  {
    name: 'Dr. Md. Abdul Kaium',
    title: 'Chairman and Associate Professor',
    department: 'Department of Marketing, University of Barishal',
    email: 'makaium@bu.ac.bd',
  },
  {
    name: 'Md. Mehedi Hassan',
    title: 'Associate Professor',
    department: 'Department of Marketing, University of Barishal',
    email: 'mehedisharifmkt@gmail.com',
  },
];

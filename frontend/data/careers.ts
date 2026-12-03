
export interface Career {
  id: string;
  title: string;
  category: string;
  description: string;
  skills: string[];
  qualifications: string[];
  courses: string[];
  opportunities: string[];
  duration: string;
}

export const careers: Career[] = [
  {
    id: 'web-developer',
    title: 'Web Developer',
    category: 'Technology',
    description:
      'Design and build websites and web applications for businesses and organisations.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Problem Solving'],
    qualifications: ['10+2', 'Diploma or degree in Computer Science (helpful)'],
    courses: ['Frontend Development', 'Full Stack Development'],
    opportunities: ['Frontend Developer', 'Backend Developer', 'Full Stack Developer'],
    duration: '6–12 months of focused learning',
  },
  {
    id: 'cloud-engineer',
    title: 'Cloud Engineer',
    category: 'Technology',
    description:
      'Help organisations deploy, manage and maintain applications and infrastructure using cloud platforms.',
    skills: ['Networking', 'Linux', 'AWS or Azure', 'Docker', 'Scripting'],
    qualifications: ['10+2', 'Diploma or degree in IT (helpful)'],
    courses: ['Cloud Computing', 'AWS Fundamentals', 'Azure Fundamentals'],
    opportunities: ['Cloud Support Associate', 'Cloud Engineer', 'Cloud Administrator'],
    duration: '6–12 months of focused learning',
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    category: 'Technology',
    description:
      'Analyse data and create reports that help organisations make informed decisions.',
    skills: ['Excel', 'SQL', 'Python', 'Statistics', 'Data Visualisation'],
    qualifications: ['10+2', 'Relevant diploma or degree (helpful)'],
    courses: ['Data Analytics', 'Excel and SQL', 'Python for Data Analysis'],
    opportunities: ['Junior Data Analyst', 'MIS Executive', 'Business Analyst'],
    duration: '4–9 months of focused learning',
  },
  {
    id: 'graphic-designer',
    title: 'Graphic Designer',
    category: 'Design',
    description:
      'Create visual content for websites, advertisements, brands and digital media.',
    skills: ['Creativity', 'Typography', 'Colour Theory', 'Figma', 'Canva'],
    qualifications: ['10+2', 'Design diploma (helpful)'],
    courses: ['Graphic Design', 'UI Design', 'Visual Communication'],
    opportunities: ['Graphic Designer', 'Visual Designer', 'Freelance Designer'],
    duration: '3–9 months of focused learning',
  },
  {
    id: 'electrician',
    title: 'Electrician',
    category: 'Skilled Trades',
    description:
      'Install, inspect and maintain electrical wiring and equipment safely.',
    skills: ['Electrical Safety', 'Wiring', 'Circuit Reading', 'Troubleshooting'],
    qualifications: ['10th or 12th, depending on training programme'],
    courses: ['ITI Electrician', 'Electrical Technician Training'],
    opportunities: ['Maintenance Electrician', 'Electrical Technician', 'Self-employed Electrician'],
    duration: 'Typically 2 years for ITI Electrician',
  },
  {
    id: 'healthcare-assistant',
    title: 'Healthcare Assistant',
    category: 'Healthcare',
    description:
      'Support healthcare professionals and help patients with everyday care needs.',
    skills: ['Patient Care', 'Communication', 'First Aid', 'Empathy'],
    qualifications: ['10th or 12th, depending on the course'],
    courses: ['General Duty Assistant', 'Patient Care Assistant'],
    opportunities: ['Hospital Assistant', 'Patient Care Assistant', 'Care Home Assistant'],
    duration: 'Varies by training programme',
  },
  {
    id: 'digital-marketer',
    title: 'Digital Marketer',
    category: 'Business',
    description:
      'Promote products and services through search engines, social media and online campaigns.',
    skills: ['SEO', 'Content Writing', 'Social Media', 'Analytics', 'Communication'],
    qualifications: ['10+2', 'Marketing qualification (helpful)'],
    courses: ['Digital Marketing', 'SEO', 'Social Media Marketing'],
    opportunities: ['SEO Executive', 'Social Media Executive', 'Digital Marketing Associate'],
    duration: '3–6 months of focused learning',
  },
  {
    id: 'accounting-assistant',
    title: 'Accounting Assistant',
    category: 'Business',
    description:
      'Maintain financial records, process invoices and support accounting activities.',
    skills: ['Basic Accounting', 'Excel', 'Tally', 'Attention to Detail'],
    qualifications: ['10+2, preferably Commerce'],
    courses: ['Tally with GST', 'Computerised Accounting'],
    opportunities: ['Accounts Assistant', 'Billing Executive', 'Junior Accountant'],
    duration: '3–6 months of focused learning',
  },
  {
    id: 'solar-technician',
    title: 'Solar PV Technician',
    category: 'Skilled Trades',
    description:
      'Install and maintain solar photovoltaic systems and related equipment.',
    skills: ['Electrical Basics', 'Safety', 'Solar Installation', 'Maintenance'],
    qualifications: ['10th or 12th, depending on training programme'],
    courses: ['Solar PV Installation', 'Renewable Energy Technician'],
    opportunities: ['Solar Installer', 'Solar Maintenance Technician', 'Field Technician'],
    duration: 'Varies by training programme',
  },
  {
    id: 'automobile-technician',
    title: 'Automobile Technician',
    category: 'Skilled Trades',
    description:
      'Inspect, service and repair vehicles and their mechanical and electrical systems.',
    skills: ['Vehicle Maintenance', 'Diagnostics', 'Mechanical Skills', 'Safety'],
    qualifications: ['10th or 12th, depending on training programme'],
    courses: ['ITI Mechanic Motor Vehicle', 'Automotive Service Technician'],
    opportunities: ['Automobile Technician', 'Service Technician', 'Workshop Assistant'],
    duration: 'Typically 2 years for ITI Mechanic Motor Vehicle',
  },
];

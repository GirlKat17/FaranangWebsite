import {
  HardHat,
  Users,
  Briefcase,
  Lightbulb,
  ClipboardCheck,
  ShieldCheck,
  Target,
  Award,
  BarChart3,
  Presentation,
  BookOpen,
  Sparkles,
} from 'lucide-react';

export type TabId = 'home' | 'about' | 'gallery' | 'contact';

export const COMPANY = {
  name: 'Faranang',
  fullName: 'Faranang Business and Training Solutions',
  tagline: 'Business and Training Solutions',
  email: 'info@faranang.co.za',
  phone: '+27 (0) 11 123 4567',
  address: '24 Main Road, Ferndale, Randburg, Gauteng',
};

export const TABS: { id: TabId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact Us' },
];

export const SETAS = [
  {
    short: 'MQA',
    name: 'Mining Qualifications Authority',
    hue: 'from-amber-400 to-amber-600',
  },
  {
    short: 'CETA',
    name: 'Construction Education & Training Authority',
    hue: 'from-sky-400 to-sky-600',
  },
  {
    short: 'TETA',
    name: 'Transport Education & Training Authority',
    hue: 'from-emerald-400 to-emerald-600',
  },
  {
    short: 'SSETA',
    name: 'Safety & Security Sector Education & Training Authority',
    hue: 'from-rose-400 to-rose-600',
  },
  {
    short: 'ETDP SETA',
    name: 'Education, Training & Development Practices',
    hue: 'from-brand-400 to-brand-600',
  },
  {
    short: 'MERSETA',
    name: 'Manufacturing, Engineering & Related Services',
    hue: 'from-teal-400 to-teal-600',
  },
  {
    short: 'LGSETA',
    name: 'Local Government Sector Education & Training Authority',
    hue: 'from-indigo-400 to-indigo-600',
  },
  {
    short: 'AgriSETA',
    name: 'Agriculture Sector Education & Training Authority',
    hue: 'from-lime-400 to-lime-600',
  },
];

export const STATS = [
  { label: 'Learners Certified', value: '15,000+' },
  { label: 'Organizations Trained', value: '380' },
  { label: 'Accredited Programs', value: '60+' },
  { label: 'Years of Service', value: '16' },
];

export const PROGRAMS = [
  {
    icon: ClipboardCheck,
    title: 'Facilitator Development',
    description:
      'Become an accredited training facilitator. Aligned to unit standards covering planning, delivery, and evaluation of learning events.',
    duration: '5-day course',
    level: 'NQF Level 5',
  },
  {
    icon: BookOpen,
    title: 'Assessor Programme',
    description:
      'Qualify to conduct outcomes-based assessments. Covers evidence gathering, assessment design, and fair decision-making.',
    duration: '4-day course',
    level: 'NQF Level 6',
  },
  {
    icon: ShieldCheck,
    title: 'Moderator Programme',
    description:
      'Train to moderate assessments across organizations. Ensures quality, consistency, and fairness in outcomes-based assessment.',
    duration: '3-day course',
    level: 'NQF Level 6',
  },
  {
    icon: HardHat,
    title: 'Mining Skills & Safety',
    description:
      'SETA-accredited safety and skills programs for mines — from hazard awareness and working at heights to legal compliance training.',
    duration: 'Varies by program',
    level: 'Accredited',
  },
  {
    icon: Briefcase,
    title: 'Business Skills for Employees',
    description:
      'Practical workplace programs for staff at every level — communication, supervision, time management, and computer literacy.',
    duration: '2–5 days',
    level: 'NQF Levels 2–5',
  },
  {
    icon: Users,
    title: 'Learnerships & Skills Programmes',
    description:
      'Full learnership delivery in partnership with employers and SETAs — recruitment, training, workplace experience, and certification.',
    duration: '12 months',
    level: 'NQF Levels 2–4',
  },
];

export const PROGRAM_OPTIONS: string[] = [
  ...PROGRAMS.map((p) => p.title),
  'Not sure yet',
];

export const TEAM_SIZES = ['1–10', '11–50', '51–200', '200+'];

export const ENQUIRY_TYPES = [
  {
    id: 'organization',
    label: 'An organization or mine',
    hint: 'Train my employees',
  },
  {
    id: 'individual',
    label: 'Myself',
    hint: 'Become a facilitator, assessor or moderator',
  },
] as const;

export const VALUES = [
  {
    icon: Target,
    title: 'Outcomes that Count',
    description:
      'We measure success by real skills demonstrated on the job — every program ends with recognized, unit-standard-based certification.',
  },
  {
    icon: Users,
    title: 'People First',
    description:
      'Many of our learners come from communities around our client sites. We meet every learner where they are and take them further.',
  },
  {
    icon: Lightbulb,
    title: 'Practical by Design',
    description:
      'Our facilitators teach with hands-on exercises, real workplace scenarios, and assessments learners can actually relate to.',
  },
  {
    icon: Award,
    title: 'Fully Accredited',
    description:
      'Accredited with all the SETAs. Every certificate we issue is recognized by employers and industry bodies across South Africa.',
  },
];

export const MILESTONES = [
  { year: '2010', title: 'Faranang opens its doors', detail: 'Founded to bring quality, accredited training to South African workplaces of every size.' },
  { year: '2013', title: 'First SETA accreditation', detail: 'Accredited to deliver outcomes-based facilitator, assessor, and moderator training.' },
  { year: '2016', title: 'Partnership with the mining sector', detail: 'Began delivering safety and skills programs on-site at mines across Gauteng and the North West.' },
  { year: '2020', title: 'Learnership expansion', detail: 'Launched full 12-month learnership programs serving youth from surrounding communities.' },
  { year: '2026', title: '15,000 certified learners', detail: 'Accredited with all the SETAs, serving organizations across mining, construction, logistics, and government.' },
];

export const TEAM = [
  { name: 'Evelyn Ramoroa', role: 'Founder and Director', initials: 'ER', focus: 'Leadership & strategy' },
  { name: 'Theriso Letule', role: 'Admin & Quality Assurance', initials: 'TL', focus: 'Quality management' },
  { name: 'Boitumelo Moganatse', role: 'Facilitator & Assessor', initials: 'BM', focus: 'ETDP SETA' },
  { name: 'Emmaula Maphalla', role: 'Facilitator & Assessor', initials: 'EM', focus: 'EWSETA' },
  { name: 'Comfort Mqwati', role: 'Admin', initials: 'CM', focus: 'Learner support' },
  { name: 'Katlego Ramoroa', role: 'Software Developer', initials: 'KR', focus: 'Systems & digital' },
];

export const GALLERY = [
  { title: 'Facilitator Development Cohort', category: 'Training', hue: 'from-brand-500 to-brand-700', icon: Presentation },
  { title: 'Mining Safety Induction', category: 'Mining', hue: 'from-amber-400 to-amber-600', icon: HardHat },
  { title: 'Assessor Programme', category: 'Training', hue: 'from-emerald-400 to-emerald-600', icon: ClipboardCheck },
  { title: 'On-Site at the Mine', category: 'Mining', hue: 'from-orange-400 to-orange-600', icon: Users },
  { title: 'Moderator Certification', category: 'Training', hue: 'from-sky-400 to-sky-600', icon: ShieldCheck },
  { title: 'Learnership Graduation', category: 'Events', hue: 'from-rose-400 to-rose-600', icon: Award },
  { title: 'Workplace Skills Day', category: 'Events', hue: 'from-teal-400 to-teal-600', icon: Briefcase },
  { title: 'Computer Literacy Class', category: 'Training', hue: 'from-indigo-400 to-indigo-600', icon: BarChart3 },
  { title: 'Certificate Handover Ceremony', category: 'Events', hue: 'from-violet-400 to-violet-600', icon: Sparkles },
];

export const GALLERY_CATEGORIES = ['All', 'Training', 'Mining', 'Events'];

export const TESTIMONIALS = [
  {
    quote:
      'Faranang trained 240 of our employees across three sites. The certificates arrived on time, and our safety incident rate dropped the same year.',
    name: 'R. van der Merwe',
    role: 'HR Manager, Mining Operation (Gauteng)',
  },
  {
    quote:
      'I completed the facilitator and assessor courses with Faranang. Today I run training for my own community — they opened that door for me.',
    name: 'Lerato M.',
    role: 'Accredited Facilitator & Assessor',
  },
  {
    quote:
      'Their moderators kept our internal assessments consistent and audit-ready. Professional from the first email to the final report.',
    name: 'S. Naidoo',
    role: 'Skills Development Facilitator, Logistics Company',
  },
];

export const CLIENTS = [
  'MQA',
  'CETA',
  'TETA',
  'SSETA',
  'ETDP SETA',
  'MERSETA',
  'LGSETA',
  'AgriSETA',
];

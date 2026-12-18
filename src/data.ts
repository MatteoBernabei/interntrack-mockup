// All data in this file is fictional. Companies, people and messages are invented.

export type Status = 'todo' | 'applied' | 'interview' | 'offer' | 'rejected';

export const STATUS_LABEL: Record<Status, string> = {
  todo: 'To apply',
  applied: 'Applied',
  interview: 'Interview',
  offer: 'Offer',
  rejected: 'Rejected',
};
export const STATUS_ORDER: Status[] = ['todo', 'applied', 'interview', 'offer', 'rejected'];

export interface Application {
  id: string;
  company: string;
  role: string;
  city: string;
  group: string;
  status: Status;
  /** Next step, with how many days from today it falls (negative = already passed). */
  next?: { label: string; days: number };
  /** Days since the application was sent. */
  sentAgo?: number;
  pay?: number;
  note?: string;
}

export const APPLICATIONS: Application[] = [
  { id: 'a1', company: 'Northwind Labs', role: 'Strategy Analyst Intern', city: 'Milan', group: 'Strategy', status: 'interview', next: { label: 'Final interview', days: 1 }, sentAgo: 18, pay: 1100, note: 'Case study on market entry. Prepare 3 questions for the partner.' },
  { id: 'a2', company: 'Halden Analytics', role: 'Data Analyst Intern', city: 'Berlin', group: 'Data', status: 'interview', next: { label: 'Technical call', days: 4 }, sentAgo: 12, pay: 1300, note: 'SQL and dashboard exercise, 45 minutes.' },
  { id: 'a3', company: 'Brightwave', role: 'Business Operations Intern', city: 'Amsterdam', group: 'Operations', status: 'applied', next: { label: 'Follow up', days: 2 }, sentAgo: 9, pay: 1200 },
  { id: 'a4', company: 'Kestrel Energy', role: 'Energy Market Analyst Intern', city: 'Rome', group: 'Strategy', status: 'applied', next: { label: 'Follow up', days: 0 }, sentAgo: 14, pay: 900 },
  { id: 'a5', company: 'Lumen Robotics', role: 'Product Operations Intern', city: 'Lisbon', group: 'Operations', status: 'applied', sentAgo: 6, pay: 1000 },
  { id: 'a6', company: 'Orbit Mobility', role: 'Growth Analyst Intern', city: 'Madrid', group: 'Data', status: 'applied', sentAgo: 11, pay: 1100 },
  { id: 'a7', company: 'Tessera Bank', role: 'Risk Analytics Intern', city: 'Zurich', group: 'Finance', status: 'offer', next: { label: 'Reply to offer', days: 3 }, sentAgo: 31, pay: 2200, note: 'Offer received. Start date to negotiate.' },
  { id: 'a8', company: 'Vela Health', role: 'Project Management Intern', city: 'Milan', group: 'Operations', status: 'todo', next: { label: 'Apply', days: 2 }, pay: 900 },
  { id: 'a9', company: 'Atlas Freight', role: 'Supply Chain Analyst Intern', city: 'Rotterdam', group: 'Operations', status: 'todo', next: { label: 'Apply', days: 6 }, pay: 1250 },
  { id: 'a10', company: 'Pinecone Retail', role: 'Pricing Analyst Intern', city: 'Paris', group: 'Data', status: 'todo', next: { label: 'Apply', days: 9 } },
  { id: 'a11', company: 'Marlowe Consulting', role: 'Junior Consultant Intern', city: 'London', group: 'Strategy', status: 'rejected', sentAgo: 40, pay: 1800 },
  { id: 'a12', company: 'Solaris Grid', role: 'Business Analyst Intern', city: 'Vienna', group: 'Strategy', status: 'rejected', sentAgo: 27 },
  { id: 'a13', company: 'Quanta Pay', role: 'Fintech Product Intern', city: 'Dublin', group: 'Finance', status: 'applied', sentAgo: 4, pay: 1500 },
  { id: 'a14', company: 'Fjord Software', role: 'Data Operations Intern', city: 'Copenhagen', group: 'Data', status: 'todo', next: { label: 'Apply', days: 1 }, pay: 1400 },
];

export const WEEK_GOAL_DEFAULT = 8;

// ---------- Search plan ----------
export const ROLE_GROUPS: { group: string; roles: string[] }[] = [
  { group: 'Strategy', roles: ['Strategy Analyst', 'Business Analyst', 'Junior Consultant'] },
  { group: 'Data', roles: ['Data Analyst', 'Growth Analyst', 'Pricing Analyst'] },
  { group: 'Operations', roles: ['Business Operations', 'Supply Chain Analyst', 'Project Management'] },
  { group: 'Finance', roles: ['Risk Analytics', 'Fintech Product', 'Corporate Finance'] },
];

export const CITIES = ['Milan', 'Rome', 'Berlin', 'Amsterdam', 'Madrid', 'Lisbon', 'Zurich', 'Paris', 'Dublin', 'Copenhagen'];

export const PLATFORMS: { name: string; kind: string; hint: string }[] = [
  { name: 'Company career pages', kind: 'Direct', hint: 'Check the careers page of target companies every week' },
  { name: 'Job boards', kind: 'Board', hint: 'Saved searches with one filter per role group' },
  { name: 'Professional network', kind: 'Network', hint: 'Short notes to people in target teams' },
  { name: 'University career service', kind: 'School', hint: 'Partner companies and career fairs' },
  { name: 'Alumni community', kind: 'Network', hint: 'Ask for a 15 minute chat, not for a job' },
];

export const WEEKLY_TASKS: string[] = [
  'Review saved searches and archive stale ones',
  'Send follow ups to applications older than 7 days',
  'Write two short notes to people in target teams',
  'Update the tracker with new replies',
  'Prepare for the next interview',
];

// ---------- Courses ----------
export type CourseStatus = 'todo' | 'doing' | 'done';
export const COURSE_STATUS_LABEL: Record<CourseStatus, string> = { todo: 'To do', doing: 'In progress', done: 'Completed' };

export interface Course {
  id: string;
  title: string;
  platform: string;
  logo?: string;
  status: CourseStatus;
  minutes?: number;
}

export const COURSES: Course[] = [
  { id: 'c1', title: 'Cloud Practitioner Essentials', platform: 'AWS', logo: 'aws-skill-builder', status: 'doing', minutes: 360 },
  { id: 'c2', title: 'Data Analytics Certificate', platform: 'Coursera', logo: 'coursera', status: 'doing', minutes: 9600 },
  { id: 'c3', title: 'Entry-Level Python Programmer', platform: 'Python Institute', logo: 'python-institute', status: 'done', minutes: 1200 },
  { id: 'c4', title: 'Platform Foundations', platform: 'Salesforce', logo: 'salesforce', status: 'todo', minutes: 240 },
  { id: 'c5', title: 'Power BI Data Analyst Associate', platform: 'Microsoft Learn', logo: 'microsoft-learn', status: 'todo', minutes: 1500 },
  { id: 'c6', title: 'Excel for Business Analysis', platform: 'Udemy', logo: 'udemy', status: 'done', minutes: 720 },
  { id: 'c7', title: 'Project Management Foundations', platform: 'LinkedIn Learning', logo: 'linkedin-learning', status: 'todo', minutes: 180 },
  { id: 'c8', title: 'Introduction to Generative AI', platform: 'Google', logo: 'google-education', status: 'todo', minutes: 90 },
  { id: 'c9', title: 'Data Science Foundations', platform: 'IBM SkillsBuild', logo: 'ibm-skillsbuild', status: 'doing', minutes: 600 },
];

// ---------- Inbox ----------
export interface Mail {
  id: string;
  from: string;
  subject: string;
  preview: string;
  body: string;
  tag: 'interview' | 'reply' | 'offer' | 'rejection' | 'info';
  ago: string;
  unread: boolean;
}

export const MAIL_TAG_LABEL: Record<Mail['tag'], string> = {
  interview: 'Interview',
  reply: 'Reply',
  offer: 'Offer',
  rejection: 'Rejection',
  info: 'Info',
};

export const MAILS: Mail[] = [
  { id: 'm1', from: 'Northwind Labs Recruiting', subject: 'Final interview: confirm your slot', preview: 'We would like to invite you to a final interview with our partner...', body: 'Hello,\n\nthank you for the great conversation last week. We would like to invite you to a final interview with one of our partners. Please confirm one of the slots below and we will send the invitation.\n\nKind regards,\nThe Recruiting Team', tag: 'interview', ago: '2 h ago', unread: true },
  { id: 'm2', from: 'Tessera Bank', subject: 'Your offer letter', preview: 'Please find attached the offer for the Risk Analytics internship...', body: 'Dear candidate,\n\nwe are pleased to share the offer for the Risk Analytics internship. Please review the terms and reply within five working days.\n\nBest regards,\nHR Team', tag: 'offer', ago: 'Yesterday', unread: true },
  { id: 'm3', from: 'Halden Analytics', subject: 'Technical call: what to prepare', preview: 'The call will cover SQL and a short dashboard exercise...', body: 'Hi,\n\nthe technical call will cover SQL and a short dashboard exercise of about 45 minutes. No preparation is needed beyond the basics.\n\nSee you soon,\nTalent Team', tag: 'interview', ago: 'Yesterday', unread: false },
  { id: 'm4', from: 'Brightwave', subject: 'We received your application', preview: 'Thank you for applying. Our team will review your profile...', body: 'Thank you for applying to the Business Operations internship. Our team will review your profile and come back to you within two weeks.', tag: 'reply', ago: '3 days ago', unread: false },
  { id: 'm5', from: 'Marlowe Consulting', subject: 'Update on your application', preview: 'After careful consideration we will not move forward...', body: 'Dear candidate,\n\nafter careful consideration we will not move forward with your application this time. We encourage you to apply again in the next cycle.\n\nBest wishes,\nRecruiting', tag: 'rejection', ago: '5 days ago', unread: false },
  { id: 'm6', from: 'Career Service', subject: 'Career fair next month', preview: 'Registration for the spring career fair is now open...', body: 'Registration for the spring career fair is now open. More than forty companies will attend. Book your slot from the student portal.', tag: 'info', ago: '6 days ago', unread: false },
];

export interface CalEvent {
  id: string;
  title: string;
  days: number;
  time: string;
  place: string;
  kind: 'interview' | 'task' | 'event';
}

export const EVENTS: CalEvent[] = [
  { id: 'e1', title: 'Final interview, Northwind Labs', days: 1, time: '10:30', place: 'Video call', kind: 'interview' },
  { id: 'e2', title: 'Technical call, Halden Analytics', days: 4, time: '15:00', place: 'Video call', kind: 'interview' },
  { id: 'e3', title: 'Reply to the Tessera Bank offer', days: 3, time: '09:00', place: '', kind: 'task' },
  { id: 'e4', title: 'Career fair', days: 12, time: '09:30', place: 'University campus', kind: 'event' },
  { id: 'e5', title: 'Coffee chat with an alumnus', days: 6, time: '17:30', place: 'Video call', kind: 'event' },
];

export interface TaskItem { id: string; title: string; due: number; done: boolean; }
export const TASKS: TaskItem[] = [
  { id: 't1', title: 'Prepare questions for the partner', due: 0, done: false },
  { id: 't2', title: 'Send follow up to Kestrel Energy', due: 0, done: false },
  { id: 't3', title: 'Update the CV with the latest course', due: 2, done: false },
  { id: 't4', title: 'Practice a SQL case', due: 3, done: false },
  { id: 't5', title: 'Thank you note after the first interview', due: -1, done: true },
];

// ---------- Helpers ----------
export type Urgency = 'red' | 'amber' | 'blue' | 'grey' | 'green';

/** Colour scale for deadlines: the closer, the more it stands out. */
export function urgencyOf(days: number): Urgency {
  if (days <= 1) return 'red';
  if (days <= 3) return 'amber';
  if (days <= 7) return 'blue';
  return 'grey';
}

export function duration(min?: number): string {
  if (!min) return '';
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (h === 0) return `${m}\u00a0min`;
  return m ? `${h}\u00a0h ${m}\u00a0min` : `${h}\u00a0h`;
}

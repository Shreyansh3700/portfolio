export type Stat = {
  value: string;
  label: string;
};

export type BulletPart = {
  text: string;
  emphasis?: boolean;
};

export type Experience = {
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  bullets: BulletPart[][];
};

export type Project = {
  name: string;
  year: string;
  url?: string;
  summary: string;
  highlights: BulletPart[][];
  tags: string[];
};

export type SkillCategory = {
  category: string;
  items: string[];
};

export type Education = {
  degree: string;
  school: string;
  location: string;
  period: string;
  gpa: string;
};

export type Contact = {
  email: string;
  linkedin: { label: string; url: string };
  github: { label: string; url: string };
};

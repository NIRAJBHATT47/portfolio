
export interface Project {
  title: string;
  description: string;
  tech: string[];
  image: string;
  link?: string;
}

export interface Skill {
  name: string;
  icon: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  bullets: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
}

export interface Saying {
  text: string;
}

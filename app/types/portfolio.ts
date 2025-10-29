export interface PortfolioData {
  hero: HeroSection
  about: AboutSection
  projects: Project[]
  skills: Skill[]
  contact: ContactSection
  theme: ThemeConfig
}

export interface HeroSection {
  name: string
  title: string
  subtitle: string
  image?: string
  backgroundColor?: string
  cta: {
    text: string
    link: string
  }
}

export interface AboutSection {
  title: string
  description: string
  image?: string
  backgroundColor?: string
}

export interface Project {
  id: string
  title: string
  description: string
  image?: string
  technologies: string[]
  liveUrl?: string
  githubUrl?: string
}

export interface Skill {
  id: string
  name: string
  level: number // 0-100
  category: string
}

export interface ContactSection {
  title: string
  email: string
  phone?: string
  backgroundColor?: string
  social: {
    github?: string
    linkedin?: string
    twitter?: string
    website?: string
  }
}

export interface ThemeConfig {
  primaryColor: string
  secondaryColor: string
  accentColor: string
  fontFamily: string
  darkMode: boolean
  sectionBackgrounds?: {
    hero?: string
    about?: string
    projects?: string
    skills?: string
    contact?: string
  }
}

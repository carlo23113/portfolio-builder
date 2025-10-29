import type { PortfolioData } from '~/types/portfolio'

const defaultPortfolio: PortfolioData = {
  hero: {
    name: 'John Doe',
    title: 'Full Stack Developer',
    subtitle: 'Building amazing web experiences',
    cta: {
      text: 'View My Work',
      link: '#projects'
    }
  },
  about: {
    title: 'About Me',
    description: 'I\'m a passionate developer with expertise in modern web technologies. I love creating elegant solutions to complex problems.'
  },
  projects: [
    {
      id: '1',
      title: 'Sample Project',
      description: 'A brief description of your project',
      technologies: ['Vue', 'Nuxt', 'Tailwind CSS'],
    }
  ],
  skills: [
    { id: '1', name: 'JavaScript', level: 90, category: 'Frontend' },
    { id: '2', name: 'TypeScript', level: 85, category: 'Frontend' },
    { id: '3', name: 'Vue.js', level: 90, category: 'Frontend' },
    { id: '4', name: 'Node.js', level: 80, category: 'Backend' }
  ],
  contact: {
    title: 'Get In Touch',
    email: 'hello@example.com',
    social: {
      github: 'https://github.com',
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com'
    }
  },
  theme: {
    primaryColor: '#3B82F6',
    secondaryColor: '#1E293B',
    accentColor: '#F59E0B',
    fontFamily: 'Inter',
    darkMode: false,
    sectionBackgrounds: {
      hero: '#ffffff',
      about: '#f9fafb',
      projects: '#ffffff',
      skills: '#f9fafb',
      contact: '#ffffff'
    }
  }
}

export const usePortfolio = () => {
  const portfolio = useState<PortfolioData>('portfolio', () => defaultPortfolio)

  const updateHero = (data: Partial<PortfolioData['hero']>) => {
    portfolio.value.hero = { ...portfolio.value.hero, ...data }
  }

  const updateAbout = (data: Partial<PortfolioData['about']>) => {
    portfolio.value.about = { ...portfolio.value.about, ...data }
  }

  const addProject = (project: Omit<PortfolioData['projects'][0], 'id'>) => {
    const newProject = {
      ...project,
      id: Date.now().toString()
    }
    portfolio.value.projects.push(newProject)
  }

  const updateProject = (id: string, data: Partial<PortfolioData['projects'][0]>) => {
    const index = portfolio.value.projects.findIndex(p => p.id === id)
    if (index !== -1) {
      portfolio.value.projects[index] = { ...portfolio.value.projects[index], ...data }
    }
  }

  const deleteProject = (id: string) => {
    portfolio.value.projects = portfolio.value.projects.filter(p => p.id !== id)
  }

  const addSkill = (skill: Omit<PortfolioData['skills'][0], 'id'>) => {
    const newSkill = {
      ...skill,
      id: Date.now().toString()
    }
    portfolio.value.skills.push(newSkill)
  }

  const updateSkill = (id: string, data: Partial<PortfolioData['skills'][0]>) => {
    const index = portfolio.value.skills.findIndex(s => s.id === id)
    if (index !== -1) {
      portfolio.value.skills[index] = { ...portfolio.value.skills[index], ...data }
    }
  }

  const deleteSkill = (id: string) => {
    portfolio.value.skills = portfolio.value.skills.filter(s => s.id !== id)
  }

  const updateContact = (data: Partial<PortfolioData['contact']>) => {
    portfolio.value.contact = { ...portfolio.value.contact, ...data }
  }

  const updateTheme = (data: Partial<PortfolioData['theme']>) => {
    portfolio.value.theme = { ...portfolio.value.theme, ...data }
  }

  const exportPortfolio = () => {
    return JSON.stringify(portfolio.value, null, 2)
  }

  const importPortfolio = (data: string) => {
    try {
      portfolio.value = JSON.parse(data)
    } catch (e) {
      console.error('Failed to import portfolio:', e)
    }
  }

  const resetPortfolio = () => {
    portfolio.value = defaultPortfolio
  }

  return {
    portfolio,
    updateHero,
    updateAbout,
    addProject,
    updateProject,
    deleteProject,
    addSkill,
    updateSkill,
    deleteSkill,
    updateContact,
    updateTheme,
    exportPortfolio,
    importPortfolio,
    resetPortfolio
  }
}

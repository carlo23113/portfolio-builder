import type { PortfolioData } from '~/types/portfolio'

export const useExportHTML = () => {
  const generateCSS = (portfolio: PortfolioData) => {
    const { theme } = portfolio
    const sectionBg = theme.sectionBackgrounds || {}

    return `
/* Reset and Base Styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: '${theme.fontFamily}', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  line-height: 1.6;
  color: ${theme.darkMode ? '#e5e7eb' : '#374151'};
  background: ${theme.darkMode ? '#0a0a0a' : '#ffffff'};
  overflow-x: hidden;
}

.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 1rem;
}

/* Hero Section */
.hero-section {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 5rem 1rem;
  background: ${sectionBg.hero || (theme.darkMode ? '#1a1a1a' : '#ffffff')};
  position: relative;
  overflow: hidden;
}

.hero-section::before {
  content: '';
  position: absolute;
  top: -10rem;
  right: -10rem;
  width: 24rem;
  height: 24rem;
  background: ${theme.primaryColor};
  opacity: 0.2;
  border-radius: 50%;
  filter: blur(80px);
  animation: pulse 4s ease-in-out infinite;
  pointer-events: none;
}

.hero-section::after {
  content: '';
  position: absolute;
  bottom: -10rem;
  left: -10rem;
  width: 24rem;
  height: 24rem;
  background: ${theme.accentColor};
  opacity: 0.2;
  border-radius: 50%;
  filter: blur(80px);
  animation: pulse 6s ease-in-out infinite;
  pointer-events: none;
}

.hero-container {
  max-width: 72rem;
  margin: 0 auto;
  position: relative;
  z-index: 10;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  align-items: center;
}

@media (min-width: 768px) {
  .hero-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.hero-content {
  text-align: center;
}

@media (min-width: 768px) {
  .hero-content {
    text-align: left;
  }
}

.hero-badge {
  display: inline-block;
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 600;
  background: ${theme.primaryColor}20;
  color: ${theme.primaryColor};
  margin-bottom: 1rem;
}

.hero-title {
  font-size: 3rem;
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: 1.5rem;
  background: linear-gradient(to right, ${theme.secondaryColor}, ${theme.primaryColor});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  color: transparent;
}

@media (min-width: 768px) {
  .hero-title {
    font-size: 4.5rem;
  }
}

.hero-subtitle {
  font-size: 1.875rem;
  font-weight: 600;
  color: ${theme.primaryColor};
  margin-bottom: 1.5rem;
}

@media (min-width: 768px) {
  .hero-subtitle {
    font-size: 3rem;
  }
}

.hero-description {
  font-size: 1.25rem;
  line-height: 1.8;
  color: ${theme.darkMode ? '#d1d5db' : '#6b7280'};
  margin-bottom: 2rem;
}

@media (min-width: 768px) {
  .hero-description {
    font-size: 1.5rem;
  }
}

.hero-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  background: ${theme.primaryColor};
  color: white;
  text-decoration: none;
  border-radius: 0.75rem;
  font-weight: 600;
  font-size: 1rem;
  box-shadow: 0 10px 30px -10px ${theme.primaryColor}80;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.hero-cta::before {
  content: '';
  position: absolute;
  inset: 0;
  background: white;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.hero-cta:hover {
  transform: translateY(-4px) scale(1.05);
  box-shadow: 0 20px 40px -10px ${theme.primaryColor}60;
}

.hero-cta:hover::before {
  opacity: 0.2;
}

.hero-image-wrapper {
  display: flex;
  justify-content: center;
  position: relative;
}

.hero-image-container {
  position: relative;
}

.hero-image-glow {
  position: absolute;
  inset: -1rem;
  border-radius: 50%;
  background: ${theme.primaryColor};
  opacity: 0.3;
  filter: blur(60px);
  animation: pulse 3s ease-in-out infinite;
}

.hero-image-border {
  position: absolute;
  inset: -0.25rem;
  border-radius: 50%;
  background: linear-gradient(to right, ${theme.primaryColor}, ${theme.accentColor}, ${theme.primaryColor});
  opacity: 0.75;
  filter: blur(4px);
  animation: spin-slow 8s linear infinite;
}

.hero-image {
  position: relative;
  width: 16rem;
  height: 16rem;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  border: 4px solid ${theme.darkMode ? 'rgba(255, 255, 255, 0.5)' : 'rgba(255, 255, 255, 0.5)'};
  transition: transform 0.5s ease;
}

@media (min-width: 768px) {
  .hero-image {
    width: 24rem;
    height: 24rem;
  }
}

.hero-image-container:hover .hero-image {
  transform: scale(1.05);
}

/* About Section */
.about-section {
  padding: 6rem 1rem;
  background: ${sectionBg.about || (theme.darkMode ? '#0f0f0f' : '#f9fafb')};
  position: relative;
  overflow: hidden;
}

.about-section::before {
  content: '';
  position: absolute;
  top: 5rem;
  left: 0;
  width: 18rem;
  height: 18rem;
  background: ${theme.accentColor};
  opacity: 0.1;
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
}

.about-section::after {
  content: '';
  position: absolute;
  bottom: 5rem;
  right: 0;
  width: 24rem;
  height: 24rem;
  background: ${theme.primaryColor};
  opacity: 0.1;
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
}

.section-header {
  text-align: center;
  margin-bottom: 4rem;
  position: relative;
  z-index: 10;
}

.section-badge {
  display: inline-block;
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 600;
  background: ${theme.primaryColor}20;
  color: ${theme.primaryColor};
  margin-bottom: 1rem;
}

.section-title {
  font-size: 2.5rem;
  font-weight: 700;
  background: linear-gradient(to right, ${theme.primaryColor}, ${theme.accentColor});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  color: transparent;
}

@media (min-width: 768px) {
  .section-title {
    font-size: 3rem;
  }
}

.about-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  align-items: center;
  position: relative;
  z-index: 10;
}

@media (min-width: 768px) {
  .about-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.about-description {
  font-size: 1.125rem;
  line-height: 1.8;
  color: ${theme.darkMode ? '#d1d5db' : '#4b5563'};
  white-space: pre-wrap;
  margin-bottom: 2rem;
}

@media (min-width: 768px) {
  .about-description {
    font-size: 1.25rem;
  }
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  padding-top: 2rem;
}

@media (min-width: 768px) {
  .stats-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.stat-card {
  text-align: center;
  padding: 1.5rem;
  background: ${theme.darkMode ? '#1a1a1a' : '#ffffff'};
  border: 1px solid ${theme.darkMode ? '#2a2a2a' : '#e5e7eb'};
  border-radius: 0.75rem;
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-5px) scale(1.05);
  box-shadow: 0 15px 30px -10px ${theme.primaryColor}40;
}

.stat-number {
  font-size: 2rem;
  font-weight: 700;
  color: ${theme.primaryColor};
  margin-bottom: 0.5rem;
}

@media (min-width: 768px) {
  .stat-number {
    font-size: 2.5rem;
  }
}

.stat-label {
  font-size: 0.875rem;
  color: ${theme.darkMode ? '#9ca3af' : '#6b7280'};
}

/* Projects Section */
.projects-section {
  padding: 6rem 1rem;
  background: ${sectionBg.projects || (theme.darkMode ? '#1a1a1a' : '#ffffff')};
  position: relative;
  overflow: hidden;
}

.projects-section::before {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 24rem;
  height: 24rem;
  background: ${theme.primaryColor};
  opacity: 0.1;
  border-radius: 50%;
  filter: blur(80px);
  animation: pulse 5s ease-in-out infinite;
  pointer-events: none;
}

.projects-section::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 20rem;
  height: 20rem;
  background: ${theme.accentColor};
  opacity: 0.1;
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
}

.section-subtitle {
  text-align: center;
  font-size: 1.125rem;
  color: ${theme.darkMode ? '#9ca3af' : '#6b7280'};
  margin-top: 1rem;
}

.projects-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  position: relative;
  z-index: 10;
}

@media (min-width: 768px) {
  .projects-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .projects-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.project-card {
  background: ${theme.darkMode ? '#262626' : '#ffffff'};
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  transition: all 0.5s ease;
}

.project-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
}

.project-image-wrapper {
  position: relative;
  height: 12rem;
  overflow: hidden;
}

.project-image-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.6), transparent);
  opacity: 0;
  transition: opacity 0.3s ease;
  z-index: 10;
}

.project-card:hover .project-image-overlay {
  opacity: 1;
}

.project-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.project-card:hover .project-image {
  transform: scale(1.1);
}

.project-content {
  padding: 1.5rem;
}

.project-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: ${theme.secondaryColor};
  margin-bottom: 0.75rem;
  transition: color 0.3s ease;
}

.project-card:hover .project-title {
  color: ${theme.primaryColor};
}

.project-description {
  font-size: 0.875rem;
  line-height: 1.7;
  color: ${theme.darkMode ? '#d1d5db' : '#6b7280'};
  margin-bottom: 1rem;
}

.project-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.tech-tag {
  padding: 0.375rem 0.75rem;
  background: ${theme.primaryColor}20;
  color: ${theme.primaryColor};
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 500;
  transition: all 0.3s ease;
}

.tech-tag:hover {
  transform: translateY(-2px) scale(1.05);
}

.project-links {
  display: flex;
  gap: 1rem;
  padding-top: 1rem;
  border-top: 1px solid ${theme.darkMode ? '#2a2a2a' : '#e5e7eb'};
}

.project-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${theme.primaryColor};
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 600;
  transition: gap 0.3s ease;
}

.project-link:hover {
  gap: 0.75rem;
}

/* Skills Section */
.skills-section {
  padding: 6rem 1rem;
  background: ${sectionBg.skills || (theme.darkMode ? '#0f0f0f' : '#f9fafb')};
  position: relative;
  overflow: hidden;
}

.skills-section::before {
  content: '';
  position: absolute;
  top: 25%;
  left: -5rem;
  width: 20rem;
  height: 20rem;
  background: ${theme.primaryColor};
  opacity: 0.1;
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
}

.skills-section::after {
  content: '';
  position: absolute;
  bottom: 25%;
  right: -5rem;
  width: 18rem;
  height: 18rem;
  background: ${theme.accentColor};
  opacity: 0.1;
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
}

.skills-categories {
  position: relative;
  z-index: 10;
}

.skills-category {
  margin-bottom: 3rem;
}

.category-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.category-bar {
  width: 0.5rem;
  height: 2rem;
  background: ${theme.primaryColor};
  border-radius: 9999px;
}

.category-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: ${theme.secondaryColor};
}

@media (min-width: 768px) {
  .category-title {
    font-size: 1.875rem;
  }
}

.skills-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 768px) {
  .skills-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.skill-item {
  padding: 1.5rem;
  background: ${theme.darkMode ? '#1a1a1a' : '#ffffff'};
  border: 1px solid ${theme.darkMode ? '#2a2a2a' : '#e5e7eb'};
  border-radius: 0.75rem;
  transition: all 0.3s ease;
}

.skill-item:hover {
  transform: translateY(-5px) scale(1.05);
  box-shadow: 0 15px 30px -10px ${theme.primaryColor}40;
}

.skill-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.75rem;
}

.skill-name {
  font-size: 1.125rem;
  font-weight: 600;
  color: ${theme.darkMode ? '#e5e7eb' : '#374151'};
}

.skill-percentage {
  font-size: 0.875rem;
  font-weight: 700;
  padding: 0.25rem 0.75rem;
  background: ${theme.primaryColor}20;
  color: ${theme.primaryColor};
  border-radius: 9999px;
}

.skill-bar-bg {
  position: relative;
  width: 100%;
  height: 0.75rem;
  background: ${theme.darkMode ? '#1a1a1a' : '#e5e7eb'};
  border-radius: 9999px;
  overflow: hidden;
  margin-bottom: 0.75rem;
}

.skill-bar {
  height: 100%;
  background: linear-gradient(to right, ${theme.primaryColor}, ${theme.accentColor});
  border-radius: 9999px;
  position: relative;
  overflow: hidden;
  transition: width 1s ease;
}

.skill-bar::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to right, transparent, rgba(255, 255, 255, 0.3), transparent);
  animation: shimmer 2s infinite;
}

.skill-dots {
  display: flex;
  gap: 0.25rem;
}

.skill-dot {
  flex: 1;
  height: 0.375rem;
  border-radius: 9999px;
  transition: all 0.3s ease;
}

/* Contact Section */
.contact-section {
  padding: 6rem 1rem;
  background: ${sectionBg.contact || (theme.darkMode ? '#1a1a1a' : '#ffffff')};
  position: relative;
  overflow: hidden;
}

.contact-section::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 24rem;
  height: 24rem;
  background: ${theme.primaryColor};
  opacity: 0.1;
  border-radius: 50%;
  filter: blur(80px);
  animation: pulse 4s ease-in-out infinite;
  pointer-events: none;
}

.contact-content {
  max-width: 80rem;
  margin: 0 auto;
  position: relative;
  z-index: 10;
}

.contact-cards {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-bottom: 3rem;
}

@media (min-width: 768px) {
  .contact-cards {
    grid-template-columns: repeat(2, 1fr);
  }
}

.contact-card {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 2rem;
  background: ${theme.darkMode ? '#1a1a1a' : '#ffffff'};
  border: 1px solid ${theme.darkMode ? '#2a2a2a' : '#e5e7eb'};
  border-radius: 1rem;
  transition: all 0.3s ease;
  text-decoration: none;
}

.contact-card:hover {
  transform: translateY(-5px) scale(1.05);
  box-shadow: 0 20px 40px -10px ${theme.primaryColor}40;
}

.contact-icon {
  width: 3.5rem;
  height: 3.5rem;
  background: ${theme.primaryColor}15;
  color: ${theme.primaryColor};
  border-radius: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.3s ease;
  flex-shrink: 0;
}

.contact-card:hover .contact-icon {
  transform: scale(1.1);
}

.contact-card-content {
  flex: 1;
}

.contact-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: ${theme.darkMode ? '#9ca3af' : '#6b7280'};
  margin-bottom: 0.25rem;
}

.contact-value {
  font-size: 1.25rem;
  font-weight: 700;
  color: ${theme.primaryColor};
  word-break: break-all;
}

.social-section-title {
  text-align: center;
  font-size: 1.125rem;
  font-weight: 600;
  color: ${theme.darkMode ? '#d1d5db' : '#374151'};
  margin-bottom: 1.5rem;
}

.social-links {
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 3rem;
}

.social-link {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 1.5rem;
  background: ${theme.darkMode ? '#1a1a1a' : '#ffffff'};
  border: 1px solid ${theme.darkMode ? '#2a2a2a' : '#e5e7eb'};
  border-radius: 1rem;
  text-decoration: none;
  transition: all 0.3s ease;
  overflow: hidden;
}

.social-link::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, ${theme.primaryColor}15, ${theme.accentColor}15);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.social-link:hover {
  transform: translateY(-5px) scale(1.1);
  box-shadow: 0 15px 30px -10px ${theme.primaryColor}40;
}

.social-link:hover::before {
  opacity: 1;
}

.social-icon {
  width: 2rem;
  height: 2rem;
  color: ${theme.primaryColor};
  position: relative;
  z-index: 10;
}

.social-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: ${theme.darkMode ? '#d1d5db' : '#374151'};
  position: relative;
  z-index: 10;
}

.contact-cta-wrapper {
  text-align: center;
  padding-top: 2rem;
}

.contact-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 2rem;
  background: linear-gradient(to right, ${theme.primaryColor}, ${theme.accentColor});
  color: white;
  text-decoration: none;
  border-radius: 0.75rem;
  font-weight: 600;
  font-size: 1rem;
  box-shadow: 0 10px 30px -10px ${theme.primaryColor}80;
  transition: all 0.3s ease;
}

.contact-cta:hover {
  transform: translateY(-4px) scale(1.05);
  box-shadow: 0 20px 40px -10px ${theme.primaryColor}60;
}

/* Animations */
@keyframes pulse {
  0%, 100% {
    opacity: 0.2;
    transform: scale(1);
  }
  50% {
    opacity: 0.3;
    transform: scale(1.1);
  }
}

@keyframes spin-slow {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes shimmer {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}

/* Responsive Adjustments */
@media (max-width: 768px) {
  .hero-section,
  .about-section,
  .projects-section,
  .skills-section,
  .contact-section {
    padding: 4rem 1rem;
  }

  .section-title {
    font-size: 2rem;
  }

  .hero-title {
    font-size: 2.5rem;
  }

  .hero-subtitle {
    font-size: 1.75rem;
  }
}
`.trim()
  }

  const generateHTML = (portfolio: PortfolioData, embedStyles = true) => {
    const { hero, about, projects, skills, contact, theme } = portfolio

    const projectsHTML = projects.map(project => `
      <div class="project-card">
        <div class="project-image-wrapper">
          ${project.image ? `
            <div class="project-image-overlay"></div>
            <img src="${project.image}" alt="${project.title}" class="project-image">
          ` : `
            <div style="display: flex; align-items: center; justify-content: center; height: 100%; background: ${theme.darkMode ? '#1a1a1a' : '#f3f4f6'};">
              <span style="color: ${theme.darkMode ? '#6b7280' : '#9ca3af'}; font-size: 0.875rem;">No image</span>
            </div>
          `}
        </div>
        <div class="project-content">
          <h3 class="project-title">${project.title}</h3>
          <p class="project-description">${project.description}</p>
          <div class="project-tech">
            ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
          </div>
          <div class="project-links">
            ${project.liveUrl ? `
              <a href="${project.liveUrl}" target="_blank" class="project-link">
                <span>Live Demo</span>
                <span>→</span>
              </a>
            ` : ''}
            ${project.githubUrl ? `
              <a href="${project.githubUrl}" target="_blank" class="project-link">
                <span>Source</span>
                <span>→</span>
              </a>
            ` : ''}
          </div>
        </div>
      </div>
    `).join('')

    const skillsByCategory = skills.reduce((acc: Record<string, typeof skills>, skill) => {
      if (!acc[skill.category]) acc[skill.category] = []
      acc[skill.category].push(skill)
      return acc
    }, {})

    const skillsHTML = Object.entries(skillsByCategory).map(([category, categorySkills]) => `
      <div class="skills-category">
        <div class="category-header">
          <div class="category-bar"></div>
          <h3 class="category-title">${category}</h3>
        </div>
        <div class="skills-grid">
          ${categorySkills.map(skill => `
            <div class="skill-item">
              <div class="skill-header">
                <span class="skill-name">${skill.name}</span>
                <span class="skill-percentage">${skill.level}%</span>
              </div>
              <div class="skill-bar-bg">
                <div class="skill-bar" style="width: ${skill.level}%"></div>
              </div>
              <div class="skill-dots">
                ${Array.from({ length: 5 }, (_, i) => `
                  <div class="skill-dot" style="background: ${i < Math.round(skill.level / 20) ? theme.primaryColor : (theme.darkMode ? '#2a2a2a' : '#e5e7eb')}"></div>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('')

    const cssContent = embedStyles
      ? `<style>${generateCSS(portfolio)}</style>`
      : '<link rel="stylesheet" href="styles.css">'

    const jsContent = embedStyles
      ? `<script>${generateJS()}</script>`
      : '<script src="script.js"></script>'

    return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${hero.name} - Portfolio</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Roboto:wght@300;400;500;700;900&family=Open+Sans:wght@300;400;600;700;800&family=Poppins:wght@300;400;500;600;700;800;900&family=Montserrat:wght@300;400;500;600;700;800;900&family=Playfair+Display:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
  ${cssContent}
</head>
<body>
  <!-- Hero Section -->
  <section class="hero-section" id="home">
    <div class="hero-container container">
      <div class="hero-grid">
        <div class="hero-content">
          <div class="hero-badge">👋 Welcome</div>
          <h1 class="hero-title">${hero.name}</h1>
          <h2 class="hero-subtitle">${hero.title}</h2>
          <p class="hero-description">${hero.subtitle}</p>
          <a href="${hero.cta.link}" class="hero-cta">
            <span>${hero.cta.text}</span>
            <span>→</span>
          </a>
        </div>
        <div class="hero-image-wrapper">
          ${hero.image ? `
            <div class="hero-image-container">
              <div class="hero-image-glow"></div>
              <div class="hero-image-border"></div>
              <img src="${hero.image}" alt="${hero.name}" class="hero-image">
            </div>
          ` : ''}
        </div>
      </div>
    </div>
  </section>

  <!-- About Section -->
  <section class="about-section" id="about">
    <div class="container">
      <div class="section-header">
        <div class="section-badge">About</div>
        <h2 class="section-title">${about.title}</h2>
      </div>
      <div class="about-grid">
        <div>
          <p class="about-description">${about.description}</p>
          <div class="stats-grid">
            <div class="stat-card">
              <div class="stat-number">5+</div>
              <div class="stat-label">Years Experience</div>
            </div>
            <div class="stat-card">
              <div class="stat-number">50+</div>
              <div class="stat-label">Projects Done</div>
            </div>
            <div class="stat-card">
              <div class="stat-number">100%</div>
              <div class="stat-label">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Projects Section -->
  <section class="projects-section" id="projects">
    <div class="container">
      <div class="section-header">
        <div class="section-badge">Portfolio</div>
        <h2 class="section-title">Projects</h2>
        <p class="section-subtitle">Check out some of my recent work</p>
      </div>
      <div class="projects-grid">
        ${projectsHTML}
      </div>
    </div>
  </section>

  <!-- Skills Section -->
  <section class="skills-section" id="skills">
    <div class="container">
      <div class="section-header">
        <div class="section-badge">Expertise</div>
        <h2 class="section-title">Skills & Technologies</h2>
        <p class="section-subtitle">Technologies I work with</p>
      </div>
      <div class="skills-categories">
        ${skillsHTML}
      </div>
    </div>
  </section>

  <!-- Contact Section -->
  <section class="contact-section" id="contact">
    <div class="contact-content container">
      <div class="section-header">
        <div class="section-badge">Get In Touch</div>
        <h2 class="section-title">${contact.title}</h2>
        <p class="section-subtitle">Let's work together on your next project</p>
      </div>

      <div class="contact-cards">
        <a href="mailto:${contact.email}" class="contact-card">
          <div class="contact-icon">
            <svg width="28" height="28" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <div class="contact-card-content">
            <div class="contact-label">Email</div>
            <div class="contact-value">${contact.email}</div>
          </div>
        </a>
        ${contact.phone ? `
          <a href="tel:${contact.phone}" class="contact-card">
            <div class="contact-icon">
              <svg width="28" height="28" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div class="contact-card-content">
              <div class="contact-label">Phone</div>
              <div class="contact-value">${contact.phone}</div>
            </div>
          </a>
        ` : ''}
      </div>

      <div>
        <h3 class="social-section-title">Connect with me</h3>
        <div class="social-links">
          ${contact.social.github ? `
            <a href="${contact.social.github}" target="_blank" class="social-link">
              <svg class="social-icon" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              <span class="social-label">GitHub</span>
            </a>
          ` : ''}
          ${contact.social.linkedin ? `
            <a href="${contact.social.linkedin}" target="_blank" class="social-link">
              <svg class="social-icon" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
              <span class="social-label">LinkedIn</span>
            </a>
          ` : ''}
          ${contact.social.twitter ? `
            <a href="${contact.social.twitter}" target="_blank" class="social-link">
              <svg class="social-icon" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
              </svg>
              <span class="social-label">Twitter</span>
            </a>
          ` : ''}
          ${contact.social.website ? `
            <a href="${contact.social.website}" target="_blank" class="social-link">
              <svg class="social-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
              </svg>
              <span class="social-label">Website</span>
            </a>
          ` : ''}
        </div>
      </div>

      <div class="contact-cta-wrapper">
        <a href="mailto:${contact.email}" class="contact-cta">
          <span>Send me a message</span>
          <span>→</span>
        </a>
      </div>
    </div>
  </section>

  ${jsContent}
</body>
</html>
`.trim()
  }

  const generateJS = () => {
    return `
// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Animate skill bars on scroll
const observerOptions = {
  threshold: 0.5,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const skillBars = entry.target.querySelectorAll('.skill-bar');
      skillBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
          bar.style.width = width;
        }, 100);
      });
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.skills-section').forEach(section => {
  observer.observe(section);
});

// Add fade-in animation on scroll for cards
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.project-card, .skill-item, .stat-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  fadeObserver.observe(el);
});
`.trim()
  }

  const downloadAsZip = async (portfolio: PortfolioData) => {
    try {
      // Generate files with embedded CSS/JS (single file option)
      const htmlEmbedded = generateHTML(portfolio, true)

      // Generate separate files option
      const htmlSeparate = generateHTML(portfolio, false)
      const css = generateCSS(portfolio)
      const js = generateJS()

      const files = [
        // Single file version (everything embedded)
        { name: 'portfolio.html', content: htmlEmbedded, type: 'text/html' },
        // Separate files version
        { name: 'index.html', content: htmlSeparate, type: 'text/html' },
        { name: 'styles.css', content: css, type: 'text/css' },
        { name: 'script.js', content: js, type: 'text/javascript' }
      ]

      // Download each file with a small delay to prevent browser blocking
      for (let i = 0; i < files.length; i++) {
        const file = files[i]
        await new Promise(resolve => setTimeout(resolve, i * 200))

        const blob = new Blob([file.content], { type: file.type })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = file.name
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
      }

      return true
    } catch (error) {
      console.error('Error exporting portfolio:', error)
      return false
    }
  }

  return {
    generateHTML,
    generateCSS,
    generateJS,
    downloadAsZip
  }
}

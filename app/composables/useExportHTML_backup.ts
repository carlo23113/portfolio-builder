import type { PortfolioData } from '~/types/portfolio'

export const useExportHTML = () => {
  const generateCSS = (portfolio: PortfolioData) => {
    const { theme } = portfolio
    const sectionBg = theme.sectionBackgrounds || {}

    return `
/* Portfolio Styles - Modern Design */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: '${theme.fontFamily}', sans-serif;
  line-height: 1.6;
  color: ${theme.darkMode ? '#e5e7eb' : '#374151'};
  background: ${theme.darkMode ? '#0a0a0a' : '#ffffff'};
  overflow-x: hidden;
}

.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 2rem;
}

/* Section Badge */
.section-badge {
  display: inline-block;
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 600;
  background: ${theme.primaryColor}33;
  color: ${theme.primaryColor};
  margin-bottom: 1rem;
}

/* Hero Section */
.hero-section {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${sectionBg.hero || (theme.darkMode ? '#1a1a1a' : '#ffffff')};
  position: relative;
  overflow: hidden;
  padding: 5rem 1rem;
}

.hero-section::before {
  content: '';
  position: absolute;
  top: -10rem;
  right: -10rem;
  width: 30rem;
  height: 30rem;
  background: ${theme.primaryColor};
  opacity: 0.1;
  border-radius: 50%;
  filter: blur(80px);
  animation: float 8s ease-in-out infinite;
}

.hero-section::after {
  content: '';
  position: absolute;
  bottom: -10rem;
  left: -10rem;
  width: 30rem;
  height: 30rem;
  background: ${theme.accentColor};
  opacity: 0.1;
  border-radius: 50%;
  filter: blur(80px);
  animation: float 10s ease-in-out infinite reverse;
}

.hero-content {
  text-align: center;
  max-width: 900px;
  margin: 0 auto;
  position: relative;
  z-index: 10;
  animation: fadeInUp 0.8s ease-out;
}

.hero-title {
  font-size: clamp(2.5rem, 8vw, 5rem);
  font-weight: 800;
  margin-bottom: 1.5rem;
  background: linear-gradient(135deg, ${theme.secondaryColor}, ${theme.primaryColor});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1.1;
  animation: slideInDown 0.8s ease-out;
}

.hero-subtitle {
  font-size: clamp(1.5rem, 4vw, 3rem);
  color: ${theme.primaryColor};
  margin-bottom: 1.5rem;
  font-weight: 700;
  animation: slideInUp 0.8s ease-out 0.2s both;
}

.hero-description {
  font-size: clamp(1.125rem, 2vw, 1.5rem);
  color: ${theme.darkMode ? '#d1d5db' : '#6b7280'};
  margin-bottom: 2.5rem;
  line-height: 1.8;
  animation: slideInUp 0.8s ease-out 0.4s both;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
}

.hero-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1.25rem 2.5rem;
  background: linear-gradient(135deg, ${theme.primaryColor}, ${theme.accentColor});
  color: white;
  text-decoration: none;
  border-radius: 0.75rem;
  font-weight: 700;
  font-size: 1.125rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 10px 30px -10px ${theme.primaryColor}80;
  animation: slideInUp 0.8s ease-out 0.6s both;
  position: relative;
  overflow: hidden;
}

.hero-cta::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
  transition: left 0.5s;
}

.hero-cta:hover::before {
  left: 100%;
}

.hero-cta:hover {
  transform: translateY(-3px) scale(1.02);
  box-shadow: 0 20px 40px -10px ${theme.primaryColor}60;
}

.hero-cta:active {
  transform: translateY(-1px) scale(0.98);
}

/* About Section */
.about-section {
  padding: 6rem 1rem;
  background: ${sectionBg.about || (theme.darkMode ? '#0f0f0f' : '#f9fafb')};
}

.section-title {
  font-size: 3rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 3rem;
  background: linear-gradient(to right, ${theme.primaryColor}, ${theme.accentColor});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.about-content {
  font-size: 1.25rem;
  line-height: 1.8;
  color: ${theme.darkMode ? '#d1d5db' : '#4b5563'};
  max-width: 800px;
  margin: 0 auto;
}

/* Projects Section */
.projects-section {
  padding: 6rem 1rem;
  background: ${sectionBg.projects || (theme.darkMode ? '#1a1a1a' : '#ffffff')};
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
}

.project-card {
  background: ${theme.darkMode ? '#262626' : '#ffffff'};
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.project-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.2);
}

.project-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.project-content {
  padding: 1.5rem;
}

.project-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 0.75rem;
  color: ${theme.secondaryColor};
}

.project-description {
  color: ${theme.darkMode ? '#d1d5db' : '#6b7280'};
  margin-bottom: 1rem;
}

.project-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.tech-tag {
  padding: 0.25rem 0.75rem;
  background: ${theme.primaryColor}33;
  color: ${theme.primaryColor};
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 500;
}

.project-links {
  display: flex;
  gap: 1rem;
}

.project-link {
  color: ${theme.primaryColor};
  text-decoration: none;
  font-weight: 600;
  font-size: 0.875rem;
  transition: all 0.2s;
}

.project-link:hover {
  text-decoration: underline;
}

/* Skills Section */
.skills-section {
  padding: 6rem 1rem;
  background: ${sectionBg.skills || (theme.darkMode ? '#0f0f0f' : '#f9fafb')};
}

.skills-category {
  margin-bottom: 3rem;
}

.category-title {
  font-size: 1.875rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  color: ${theme.secondaryColor};
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.skill-item {
  background: ${theme.darkMode ? '#1a1a1a' : '#ffffff'};
  padding: 1.5rem;
  border-radius: 0.75rem;
  border: 1px solid ${theme.darkMode ? '#2a2a2a' : '#e5e7eb'};
}

.skill-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.75rem;
}

.skill-name {
  font-weight: 600;
  color: ${theme.darkMode ? '#e5e7eb' : '#374151'};
}

.skill-level {
  font-size: 0.875rem;
  font-weight: 700;
  padding: 0.25rem 0.75rem;
  background: ${theme.primaryColor}33;
  color: ${theme.primaryColor};
  border-radius: 9999px;
}

.skill-bar-bg {
  width: 100%;
  height: 0.75rem;
  background: ${theme.darkMode ? '#1a1a1a' : '#e5e7eb'};
  border-radius: 9999px;
  overflow: hidden;
}

.skill-bar {
  height: 100%;
  background: linear-gradient(to right, ${theme.primaryColor}, ${theme.accentColor});
  border-radius: 9999px;
  transition: width 1s ease-out;
}

/* Contact Section */
.contact-section {
  padding: 6rem 1rem;
  background: ${sectionBg.contact || (theme.darkMode ? '#1a1a1a' : '#ffffff')};
}

.contact-content {
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
}

.contact-email {
  font-size: 2rem;
  font-weight: 700;
  color: ${theme.primaryColor};
  text-decoration: none;
  display: inline-block;
  margin-bottom: 2rem;
  transition: all 0.2s;
}

.contact-email:hover {
  transform: scale(1.05);
}

.social-links {
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.social-link {
  padding: 1rem 1.5rem;
  background: ${theme.primaryColor}33;
  color: ${theme.primaryColor};
  text-decoration: none;
  border-radius: 0.75rem;
  font-weight: 600;
  transition: all 0.3s ease;
}

.social-link:hover {
  background: ${theme.primaryColor};
  color: white;
  transform: translateY(-2px);
}

/* Animations */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive */
@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }

  .hero-subtitle {
    font-size: 1.75rem;
  }

  .hero-description {
    font-size: 1.125rem;
  }

  .section-title {
    font-size: 2rem;
  }

  .projects-grid,
  .skills-grid {
    grid-template-columns: 1fr;
  }
}
`.trim()
  }

  const generateHTML = (portfolio: PortfolioData, embedStyles = true) => {
    const { hero, about, projects, skills, contact, theme } = portfolio

    const projectsHTML = projects.map(project => `
      <div class="project-card">
        ${project.image ? `<img src="${project.image}" alt="${project.title}" class="project-image">` : ''}
        <div class="project-content">
          <h3 class="project-title">${project.title}</h3>
          <p class="project-description">${project.description}</p>
          <div class="project-tech">
            ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
          </div>
          <div class="project-links">
            ${project.liveUrl ? `<a href="${project.liveUrl}" target="_blank" class="project-link">Live Demo →</a>` : ''}
            ${project.githubUrl ? `<a href="${project.githubUrl}" target="_blank" class="project-link">GitHub →</a>` : ''}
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
        <h3 class="category-title">${category}</h3>
        <div class="skills-grid">
          ${categorySkills.map(skill => `
            <div class="skill-item">
              <div class="skill-header">
                <span class="skill-name">${skill.name}</span>
                <span class="skill-level">${skill.level}%</span>
              </div>
              <div class="skill-bar-bg">
                <div class="skill-bar" style="width: ${skill.level}%"></div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('')

    // Embed CSS and JS directly or use external files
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
    <div class="hero-content">
      <h1 class="hero-title">${hero.name}</h1>
      <h2 class="hero-subtitle">${hero.title}</h2>
      <p class="hero-description">${hero.subtitle}</p>
      <a href="${hero.cta.link}" class="hero-cta">
        <span>${hero.cta.text}</span>
        <span>→</span>
      </a>
    </div>
  </section>

  <!-- About Section -->
  <section class="about-section" id="about">
    <div class="container">
      <h2 class="section-title">${about.title}</h2>
      <p class="about-content">${about.description}</p>
    </div>
  </section>

  <!-- Projects Section -->
  <section class="projects-section" id="projects">
    <div class="container">
      <h2 class="section-title">Projects</h2>
      <div class="projects-grid">
        ${projectsHTML}
      </div>
    </div>
  </section>

  <!-- Skills Section -->
  <section class="skills-section" id="skills">
    <div class="container">
      <h2 class="section-title">Skills & Technologies</h2>
      ${skillsHTML}
    </div>
  </section>

  <!-- Contact Section -->
  <section class="contact-section" id="contact">
    <div class="container">
      <div class="contact-content">
        <h2 class="section-title">${contact.title}</h2>
        <a href="mailto:${contact.email}" class="contact-email">${contact.email}</a>
        ${contact.phone ? `<p style="font-size: 1.25rem; margin-bottom: 2rem;"><a href="tel:${contact.phone}" style="color: ${theme.darkMode ? '#d1d5db' : '#6b7280'}; text-decoration: none;">${contact.phone}</a></p>` : ''}
        <div class="social-links">
          ${contact.social.github ? `<a href="${contact.social.github}" target="_blank" class="social-link">GitHub</a>` : ''}
          ${contact.social.linkedin ? `<a href="${contact.social.linkedin}" target="_blank" class="social-link">LinkedIn</a>` : ''}
          ${contact.social.twitter ? `<a href="${contact.social.twitter}" target="_blank" class="social-link">Twitter</a>` : ''}
          ${contact.social.website ? `<a href="${contact.social.website}" target="_blank" class="social-link">Website</a>` : ''}
        </div>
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

// Add fade-in animation on scroll
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.project-card, .skill-item').forEach(el => {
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

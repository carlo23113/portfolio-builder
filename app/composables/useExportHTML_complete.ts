// This file contains the complete CSS with all modern design features
// Copy this content to replace the generateCSS function in useExportHTML.ts

const generateCompleteCSS = (portfolio: PortfolioData) => {
  const { theme } = portfolio
  const sectionBg = theme.sectionBackgrounds || {}

  return `
/* Modern Portfolio Styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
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

/* Section Badges */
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

/* Scroll Indicator */
.scroll-indicator {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  animation: bounce 2s infinite;
  opacity: 0.5;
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

/* About Section */
.about-section {
  padding: 6rem 1rem;
  background: ${sectionBg.about || (theme.darkMode ? '#0f0f0f' : '#f9fafb')};
  position: relative;
}

.about-section::before {
  content: '';
  position: absolute;
  top: 5rem;
  left: 0;
  width: 20rem;
  height: 20rem;
  background: ${theme.accentColor};
  opacity: 0.05;
  border-radius: 50%;
  filter: blur(60px);
}

.section-title {
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 700;
  text-align: center;
  margin-bottom: 3rem;
  background: linear-gradient(135deg, ${theme.primaryColor}, ${theme.accentColor});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.about-content {
  font-size: clamp(1.125rem, 2vw, 1.375rem);
  line-height: 1.9;
  color: ${theme.darkMode ? '#d1d5db' : '#4b5563'};
  max-width: 900px;
  margin: 0 auto;
  text-align: center;
  white-space: pre-wrap;
}

/* Stats Grid */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 2rem;
  margin-top: 4rem;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}

.stat-card {
  text-align: center;
  padding: 2rem 1.5rem;
  background: ${theme.darkMode ? '#1a1a1a' : '#ffffff'};
  border-radius: 1rem;
  border: 1px solid ${theme.darkMode ? '#2a2a2a' : '#e5e7eb'};
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-5px) scale(1.05);
  box-shadow: 0 20px 40px -10px ${theme.primaryColor}30;
  border-color: ${theme.primaryColor}50;
}

.stat-value {
  font-size: 2.5rem;
  font-weight: 800;
  color: ${theme.primaryColor};
  margin-bottom: 0.5rem;
}

.stat-label {
  font-size: 0.875rem;
  color: ${theme.darkMode ? '#9ca3af' : '#6b7280'};
  font-weight: 500;
}

/* Projects Section */
.projects-section {
  padding: 6rem 1rem;
  background: ${sectionBg.projects || (theme.darkMode ? '#1a1a1a' : '#ffffff')};
  position: relative;
}

.projects-section::before {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 25rem;
  height: 25rem;
  background: ${theme.primaryColor};
  opacity: 0.05;
  border-radius: 50%;
  filter: blur(80px);
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2.5rem;
  margin-top: 3rem;
}

.project-card {
  background: ${theme.darkMode ? '#262626' : '#ffffff'};
  border-radius: 1.5rem;
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid ${theme.darkMode ? '#3a3a3a' : '#e5e7eb'};
  animation: fadeInUp 0.6s ease-out both;
  animation-delay: calc(var(--index) * 0.1s);
}

.project-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 25px 50px -12px ${theme.primaryColor}40;
  border-color: ${theme.primaryColor}60;
}

.project-image-wrapper {
  position: relative;
  width: 100%;
  height: 220px;
  overflow: hidden;
  background: ${theme.darkMode ? '#1a1a1a' : '#f3f4f6'};
}

.project-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.project-card:hover .project-image {
  transform: scale(1.1);
}

.project-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
  opacity: 0;
  transition: opacity 0.3s;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding: 1.5rem;
  gap: 1rem;
}

.project-card:hover .project-overlay {
  opacity: 1;
}

.project-content {
  padding: 2rem;
}

.project-title {
  font-size: 1.75rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: ${theme.secondaryColor};
  line-height: 1.3;
}

.project-description {
  color: ${theme.darkMode ? '#d1d5db' : '#6b7280'};
  margin-bottom: 1.5rem;
  line-height: 1.7;
  font-size: 1rem;
}

.project-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.tech-tag {
  padding: 0.4rem 1rem;
  background: ${theme.primaryColor}20;
  color: ${theme.primaryColor};
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 600;
  transition: all 0.2s;
  border: 1px solid ${theme.primaryColor}30;
}

.tech-tag:hover {
  background: ${theme.primaryColor}30;
  transform: translateY(-2px);
}

.project-links {
  display: flex;
  gap: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid ${theme.darkMode ? '#3a3a3a' : '#e5e7eb'};
}

.project-link {
  color: ${theme.primaryColor};
  text-decoration: none;
  font-weight: 600;
  font-size: 0.9375rem;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.project-link:hover {
  gap: 0.75rem;
  text-decoration: underline;
}

/* Skills Section */
.skills-section {
  padding: 6rem 1rem;
  background: ${sectionBg.skills || (theme.darkMode ? '#0f0f0f' : '#f9fafb')};
  position: relative;
}

.skills-category {
  margin-bottom: 4rem;
}

.category-title {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 2rem;
  color: ${theme.secondaryColor};
  position: relative;
  padding-left: 1.5rem;
}

.category-title::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 0.5rem;
  height: 2.5rem;
  background: linear-gradient(to bottom, ${theme.primaryColor}, ${theme.accentColor});
  border-radius: 9999px;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}

.skill-item {
  background: ${theme.darkMode ? '#1a1a1a' : '#ffffff'};
  padding: 2rem;
  border-radius: 1rem;
  border: 1px solid ${theme.darkMode ? '#2a2a2a' : '#e5e7eb'};
  transition: all 0.3s ease;
}

.skill-item:hover {
  transform: translateY(-5px) scale(1.02);
  box-shadow: 0 15px 30px -10px ${theme.primaryColor}30;
  border-color: ${theme.primaryColor}50;
}

.skill-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.skill-name {
  font-weight: 700;
  font-size: 1.125rem;
  color: ${theme.darkMode ? '#e5e7eb' : '#374151'};
}

.skill-level {
  font-size: 0.875rem;
  font-weight: 700;
  padding: 0.35rem 0.85rem;
  background: ${theme.primaryColor}20;
  color: ${theme.primaryColor};
  border-radius: 9999px;
  border: 1px solid ${theme.primaryColor}30;
}

.skill-bar-bg {
  width: 100%;
  height: 0.75rem;
  background: ${theme.darkMode ? '#1a1a1a' : '#e5e7eb'};
  border-radius: 9999px;
  overflow: hidden;
  position: relative;
}

.skill-bar {
  height: 100%;
  background: linear-gradient(90deg, ${theme.primaryColor}, ${theme.accentColor});
  border-radius: 9999px;
  transition: width 1.2s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

.skill-bar::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
  animation: shimmer 2s infinite;
}

/* Contact Section */
.contact-section {
  padding: 6rem 1rem;
  background: ${sectionBg.contact || (theme.darkMode ? '#1a1a1a' : '#ffffff')};
  position: relative;
}

.contact-section::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 30rem;
  height: 30rem;
  background: ${theme.primaryColor};
  opacity: 0.05;
  border-radius: 50%;
  filter: blur(80px);
}

.contact-content {
  max-width: 700px;
  margin: 0 auto;
  text-align: center;
  position: relative;
  z-index: 10;
}

.contact-email {
  font-size: clamp(1.5rem, 3vw, 2.5rem);
  font-weight: 700;
  color: ${theme.primaryColor};
  text-decoration: none;
  display: inline-block;
  margin-bottom: 2.5rem;
  transition: all 0.3s ease;
  position: relative;
}

.contact-email::after {
  content: '';
  position: absolute;
  bottom: -5px;
  left: 0;
  width: 100%;
  height: 3px;
  background: linear-gradient(90deg, ${theme.primaryColor}, ${theme.accentColor});
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.contact-email:hover::after {
  transform: scaleX(1);
}

.contact-email:hover {
  transform: scale(1.05);
}

.social-links {
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  flex-wrap: wrap;
  margin-top: 3rem;
}

.social-link {
  padding: 1.25rem 2rem;
  background: linear-gradient(135deg, ${theme.primaryColor}20, ${theme.accentColor}20);
  color: ${theme.primaryColor};
  text-decoration: none;
  border-radius: 1rem;
  font-weight: 600;
  font-size: 1.0625rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: 2px solid ${theme.primaryColor}30;
  position: relative;
  overflow: hidden;
}

.social-link::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  border-radius: 50%;
  background: ${theme.primaryColor}20;
  transform: translate(-50%, -50%);
  transition: width 0.6s, height 0.6s;
}

.social-link:hover::before {
  width: 300px;
  height: 300px;
}

.social-link:hover {
  background: linear-gradient(135deg, ${theme.primaryColor}, ${theme.accentColor});
  color: white;
  transform: translateY(-5px) scale(1.05);
  box-shadow: 0 15px 30px -10px ${theme.primaryColor}60;
  border-color: transparent;
}

/* Animations */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideInDown {
  from {
    opacity: 0;
    transform: translateY(-40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% {
    transform: translateX(-50%) translateY(0);
  }
  40% {
    transform: translateX(-50%) translateY(-10px);
  }
  60% {
    transform: translateX(-50%) translateY(-5px);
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

/* Responsive Design */
@media (max-width: 768px) {
  .container {
    padding: 0 1.5rem;
  }

  .hero-section {
    padding: 3rem 1rem;
  }

  .about-section,
  .projects-section,
  .skills-section,
  .contact-section {
    padding: 4rem 1rem;
  }

  .projects-grid,
  .skills-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }

  .social-links {
    gap: 1rem;
  }

  .social-link {
    padding: 1rem 1.5rem;
    font-size: 0.9375rem;
  }
}

@media (max-width: 480px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }

  .skill-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }
}

/* Print Styles */
@media print {
  .hero-section::before,
  .hero-section::after,
  .about-section::before,
  .projects-section::before,
  .contact-section::before {
    display: none;
  }

  .project-card,
  .skill-item,
  .stat-card {
    break-inside: avoid;
  }
}
`.trim()
}

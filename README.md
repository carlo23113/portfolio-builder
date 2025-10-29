# Portfolio Builder

A professional, modern portfolio builder built with Nuxt 3 and Tailwind CSS. Create stunning portfolios in minutes with an intuitive drag-and-drop interface and live preview.

## Features

- **Live Preview**: See your changes in real-time as you edit
- **Section Editors**: Customize hero, about, projects, skills, and contact sections
- **Theme Customization**: Change colors, fonts, and enable dark mode
- **Export/Import**: Save and load your portfolio data as JSON
- **Responsive Design**: Mobile-friendly portfolio templates
- **Modern UI**: Clean, professional design with smooth animations

## Setup

Install dependencies:

```bash
npm install
```

## Development

Start the development server on `http://localhost:3000`:

```bash
npm run dev
```

## Building for Production

Build the application for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Usage

1. **Edit Your Portfolio**: Use the editor panel to customize each section
   - Hero: Add your name, title, and tagline
   - About: Write your bio and add an image
   - Projects: Showcase your work with descriptions and links
   - Skills: Display your technical skills with progress bars
   - Contact: Add your email and social media links

2. **Customize Theme**: Change colors and fonts to match your brand

3. **View Modes**:
   - **Editor**: Focus on editing your content
   - **Preview**: See how your portfolio looks
   - **Split**: Edit and preview side-by-side

4. **Export/Import**: Save your work as JSON and import it later

## Technologies

- **Nuxt 3**: Vue.js framework for production
- **Tailwind CSS**: Utility-first CSS framework
- **TypeScript**: Type-safe development
- **Vue Composables**: State management with Vue's Composition API

## Project Structure

```
portfolio-builder/
├── components/
│   ├── builder/       # Editor components
│   └── preview/       # Preview components
├── composables/       # Vue composables (state management)
├── pages/            # Nuxt pages
├── types/            # TypeScript types
└── public/           # Static assets
```

## License

MIT

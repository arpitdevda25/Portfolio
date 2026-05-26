# Arpit Devda — Portfolio Website

A modern, responsive, and professional developer portfolio built with **React.js**, **Tailwind CSS**, and **Framer Motion**.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-FF0055?logo=framer&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)

---

## ✨ Features

- **Dark/Light Mode** — Toggle with system preference detection and persistence
- **Smooth Animations** — Page transitions, scroll reveals, hover effects via Framer Motion
- **Typing Animation** — Dynamic role display in the hero section
- **Animated Skill Bars** — Progress bars with shimmer effects for each skill category
- **Glassmorphism UI** — Modern card design with backdrop blur and subtle borders
- **Scroll Progress Indicator** — Visual progress bar at the top of the page
- **Back-to-Top Button** — Floating button for quick navigation
- **Contact Form** — Client-side validated form with success state
- **Animated Counters** — Stats that count up when scrolled into view
- **Fully Responsive** — Mobile, tablet, and desktop optimized
- **SEO Optimized** — Meta tags, semantic HTML, proper heading hierarchy

## 📂 Project Structure

```
Portfolio AG/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        # Navigation + scroll progress
│   │   ├── Hero.jsx          # Hero section with typing animation
│   │   ├── About.jsx         # About, education, stats
│   │   ├── Skills.jsx        # Categorized skill cards
│   │   ├── Projects.jsx      # Project cards with tech badges
│   │   ├── Experience.jsx    # Work experience & certifications
│   │   ├── Contact.jsx       # Contact form + info cards
│   │   ├── Footer.jsx        # Footer + Back-to-top button
│   │   └── Loader.jsx        # Loading screen animation
│   ├── context/
│   │   └── ThemeContext.jsx   # Dark/light mode context
│   ├── data/
│   │   └── resumeData.js     # All resume content (single source of truth)
│   ├── App.jsx               # Main application component
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles + Tailwind directives
├── index.html                # HTML template with SEO meta tags
├── tailwind.config.js        # Tailwind configuration
├── postcss.config.js         # PostCSS configuration
├── vite.config.js            # Vite configuration
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** (v8 or higher)

### Installation

```bash
# 1. Clone or navigate to the project directory
cd "Portfolio AG"

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be running at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 🎨 Customization

### Update Your Resume Data

All content is centralized in `src/data/resumeData.js`. Simply update this file to change:

- Personal information (name, email, links)
- About me / summary
- Education details
- Work experience
- Projects
- Skills and proficiency levels
- Certifications
- Statistics

### Add Your Resume PDF

Place your resume PDF file as `public/Arpit_Devda_Resume.pdf` for the download button to work.

### Customize Colors

Edit the color palette in `tailwind.config.js` under `theme.extend.colors`.

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI framework |
| Tailwind CSS 3 | Utility-first styling |
| Framer Motion | Animations & transitions |
| React Icons | Icon library |
| React Type Animation | Typing effect |
| React Intersection Observer | Scroll-based animations |
| Vite | Build tool & dev server |

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Designed & Developed by Arpit Devda**

# Jagadeesh Veeranki — Developer Portfolio

Personal portfolio website for **Jagadeesh Veeranki**, MCA student specializing in Java Full Stack Web Development.

**Live Demo:** [https://jagadeeshveeranki36.github.io/Portfolio/](https://jagadeeshveeranki36.github.io/Portfolio/)

Built with an obsidian-graphite and emerald palette (light & dark themes), live Three.js WebGL 3D geometry, GSAP ScrollTrigger reveals, Lenis smooth scroll, Framer Motion interactions, official technology brand logos (`react-icons`), and a custom chamfered `JV` architectural monogram.

---

## Tech Stack

- **Core Framework:** React 19 + Vite
- **Styling:** Tailwind CSS
- **3D & Motion:** Three.js (WebGL), GSAP + ScrollTrigger, Lenis (smooth scroll), Framer Motion
- **Logos & Icons:** `react-icons` (Simple Icons & Font Awesome 6), Lucide React, custom SVG brand seals
- **Contact Form:** EmailJS (`@emailjs/browser`)

---

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:5173/Portfolio/`.

### Environment Variables (Optional)

Copy `.env.example` to `.env` to override EmailJS credentials:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

---

## Build & Deployment

```bash
npm run lint
npm run build
npm run deploy
```

GitHub Pages deploys automatically on pushes to `main` via `.github/workflows/deploy.yml`.

---

## Project Structure

```text
public/
├── favicon.svg              # Chamfered JV monogram favicon
├── profile.jpg              # Portrait photo
└── resume.pdf               # Downloadable resume
src/
├── components/
│   ├── BackToTop.jsx
│   ├── CertSeal.jsx         # Certification provider seals (IBM, OTP, etc.)
│   ├── Footer.jsx
│   ├── Logo.jsx             # Custom JV architectural monogram
│   ├── Navbar.jsx
│   ├── Portrait3D.jsx       # Circular orbital 3D portrait stage
│   ├── Reveal3D.jsx         # GSAP ScrollTrigger 3D reveal wrapper
│   ├── ScrollProgress.jsx
│   ├── SocialSidebar.jsx
│   ├── TechLogo.jsx         # Official tech brand icon mapper (react-icons)
│   ├── ThemeToggle.jsx
│   ├── ThreeScene3D.jsx     # Live Three.js WebGL geometric sculpture
│   └── Tilt3DCard.jsx       # Interactive 3D tilt & specular glare card
├── hooks/
│   └── useTheme.js
├── sections/
│   ├── About.jsx
│   ├── Certifications.jsx
│   ├── Contact.jsx
│   ├── Education.jsx
│   ├── Hero.jsx
│   ├── Projects.jsx
│   └── Skills.jsx
├── App.jsx                  # Lenis smooth scroll + GSAP ticker + MotionConfig
├── index.css
└── main.jsx
```

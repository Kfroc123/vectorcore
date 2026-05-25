# Vector Core — Digital Agency Website

> A premium, high-converting digital agency website built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

---

## 🌐 Live Site

**[https://vectorcore.vercel.app](https://vectorcore.vercel.app)**

GitHub: [https://github.com/detechguy48-cloud/vectorcore](https://github.com/detechguy48-cloud/vectorcore)

---

## 📋 Table of Contents

- [About](#about)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Project Structure](#project-structure)
- [Pages & Routes](#pages--routes)
- [Components](#components)
- [Design System](#design-system)
- [Getting Started](#getting-started)
- [Deployment](#deployment)
- [Roadmap](#roadmap)
- [Contact](#contact)

---

## About

Vector Core is a full-service digital agency based in Nigeria offering world-class digital solutions:

- **UI/UX Design** — Product design, dashboards, mobile apps
- **Web Design & Development** — React, Next.js, landing pages, e-commerce
- **Graphic Design** — Print, packaging, social media, pitch decks
- **Motion Graphics** — Explainer videos, UI animations, video ads
- **Branding & Identity** — Logo, brand guidelines, visual systems
- **AI Solutions** — Chatbots, workflow automation, LLM integration

Built as a production-ready, conversion-focused agency platform that communicates authority, strategy, results, and trust.

**Email:** vectorcoree@gmail.com
**Location:** Nigeria

---

## 🛠 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **React** | 18.3.1 | UI framework |
| **TypeScript** | 5.5.4 | Type safety |
| **Vite** | 5.2.0 | Build tool & dev server |
| **Tailwind CSS** | 3.4.17 | Utility-first styling |
| **Framer Motion** | 11.5.4 | Animations & motion design |
| **React Router DOM** | 6.26.2 | Client-side routing |
| **Lucide React** | 0.522.0 | Icon library |

---

## ✨ Features

### 🧭 Navigation
- Desktop mega dropdown — 4 columns, 12 services, animated
- Mobile full-screen slide-in drawer with services accordion
- All 12 services grouped by: Design / Creative / Technology / Specialty
- Sticky navbar with glass blur effect on scroll
- Active route highlighting

### 🎬 Animations & Motion
- Hero image slider — 12 real UI/UX design images in 2 columns scrolling upward
- Scroll-triggered fade + slide animations (up, left, right directions)
- Staggered card entrance animations with configurable delay
- Animated counters with spring physics
- Parallax glowing background blobs in hero
- Auto-sliding team carousel (pauses on hover)
- Dual testimonials infinite marquee (opposite directions)
- Animated progress bars in Results section
- Blog post reading progress bar at top of screen
- 3D tilt hover effect on portfolio cards
- Smooth accordion open/close for FAQ and mobile nav

### 📄 Homepage Sections (20+)
1. Hero with real UI/UX image slider
2. Animated stats counters
3. Strategy section — 3 pillars (User Psychology, Data-Driven Design, CRO)
4. Services snapshot — 6 clickable service cards
5. Industries served — 6 sectors
6. Featured Work with 3D hover + overlay reveal
7. Mid-page CTA strip #1
8. Before vs After — 3 project comparisons
9. Results breakdown with animated progress bars
10. How We Work — 4 connected steps
11. Why Clients Switch to Us — 6 pain-point cards
12. Why Vector Core — features grid
13. Engagement Models — Project / Retainer / Dedicated Team
14. Meet the Team — auto-sliding carousel
15. Testimonials — dual infinite marquee
16. Insights preview — 3 blog cards with real photos + direct links
17. Mid-page CTA strip #2
18. FAQ accordion
19. Final CTA with pulsing glow

### 📖 Blog / Insights
- 3 full long-form blog posts with real Unsplash images
- Reading progress bar on every post
- Before/After comparison cards inside posts
- Copy link / share button
- Related posts section at the bottom
- Newsletter signup form on index page
- CTA box at the end of every article

### 🛎 Service Pages (6)
Each service page includes:
- Hero with animated badge + headline
- 6 specialty niches with icons
- Portfolio showcase (4 project cards)
- What's included checklist
- Client testimonial
- Timeline / process card
- CTA to contact

> Motion Graphics page has a **video player modal** that opens on portfolio card click

### 🤖 AI Chatbot
- Floating bottom-right widget
- Vector Core logo in chat header and bot avatar
- Rule-based keyword intent detection
- Responds to: services, pricing, timeline, contact, location, branding, motion, AI, web, graphic queries
- Animated online indicator

---

## 📁 Project Structure

```
vectorcore/
├── public/
│   └── logo.jpg                    # Vector Core brand logo
│
├── src/
│   ├── App.tsx                     # Root app + all route definitions
│   ├── index.tsx                   # React DOM entry point
│   ├── index.css                   # Global styles, Tailwind, custom animations
│   │
│   ├── components/
│   │   ├── Navbar.tsx              # Desktop mega menu + mobile drawer nav
│   │   ├── Footer.tsx              # Site footer with all service links
│   │   ├── ChatWidget.tsx          # Floating AI chatbot widget
│   │   ├── TeamSlider.tsx          # Auto-scrolling team carousel
│   │   └── ScrollToTop.tsx         # Resets scroll position on route change
│   │
│   ├── pages/
│   │   ├── Home.tsx                # Full homepage (20+ sections, 850+ lines)
│   │   ├── Services.tsx            # Services overview page
│   │   ├── Work.tsx                # Portfolio & case studies
│   │   ├── HowItWorks.tsx          # Agency process page
│   │   ├── Pricing.tsx             # Pricing packages
│   │   ├── About.tsx               # Team & company story
│   │   ├── Contact.tsx             # Contact form (vectorcoree@gmail.com)
│   │   │
│   │   ├── services/
│   │   │   ├── WebDesign.tsx       # Web design service page
│   │   │   ├── GraphicDesign.tsx   # Graphic design service page
│   │   │   ├── UIUXDesign.tsx      # UI/UX design service page
│   │   │   ├── MotionGraphics.tsx  # Motion + video player modal
│   │   │   ├── Branding.tsx        # Branding & identity service page
│   │   │   └── AISolutions.tsx     # AI solutions service page
│   │   │
│   │   └── insights/
│   │       ├── Insights.tsx        # Blog index — featured + 2 cards
│   │       ├── UXConversion.tsx    # Post: 7 UX Changes (6 images)
│   │       ├── UXMistakes.tsx      # Post: 5 UX Mistakes (4 images)
│   │       └── DesignThatSells.tsx # Post: Website That Sells (5 images)
│   │
├── tailwind.config.js              # Custom brand colors + animation keyframes
├── vite.config.ts                  # Vite build configuration
├── tsconfig.json                   # TypeScript compiler options
├── postcss.config.js               # PostCSS config for Tailwind
└── package.json                    # All dependencies and npm scripts
```

---

## 🗺 Pages & Routes

| Route | Page | Description |
|---|---|---|
| `/` | Home | Full homepage with all 20+ sections |
| `/services` | Services | All services overview |
| `/services/ui-ux` | UI/UX Design | Niched page + portfolio |
| `/services/web-design` | Web Design | Niched page + portfolio |
| `/services/graphic-design` | Graphic Design | Niched page + portfolio |
| `/services/motion` | Motion Graphics | Video portfolio + player modal |
| `/services/branding` | Branding & Identity | Niched page + portfolio |
| `/services/ai` | AI Solutions | Case studies + portfolio |
| `/work` | Our Work | Full portfolio |
| `/how-it-works` | How It Works | 4-step process |
| `/pricing` | Pricing | Packages and tiers |
| `/about` | About | Team and company |
| `/contact` | Contact | Contact form |
| `/insights` | Insights | Blog index |
| `/insights/ux-conversion` | Blog Post 1 | 7 UX Changes That Double Conversion |
| `/insights/ux-mistakes` | Blog Post 2 | 5 Most Expensive UX Mistakes |
| `/insights/design-that-sells` | Blog Post 3 | Website That Sells While You Sleep |

---

## 🧩 Components

### `Navbar.tsx`
- **Desktop:** Horizontal links + hover-triggered 4-column mega dropdown for Services
- **Mobile:** Full-screen right slide-in drawer with services accordion, all grouped by category, fixed CTA footer
- Logo uses `mix-blend-mode: screen` to remove white background
- Body scroll locks when mobile menu is open

### `TeamSlider.tsx`
- Horizontal auto-scrolling carousel of 8 team members
- CSS animation `team-slide 40s linear infinite`
- Pauses on `mouseenter`, resumes on `mouseleave`
- Cards: avatar initials, name, role, specialty, social links (LinkedIn/Twitter/Instagram)

### `ChatWidget.tsx`
- Floating bottom-right toggle button
- Rule-based chatbot — keyword matching intent detection
- Handles: services, pricing, timeline, contact, location, branding, motion, AI, web, graphic
- Vector Core logo in both the header and bot message avatar

### `Footer.tsx`
- 5-column responsive grid
- Columns: Brand info + Design services + Creative & Tech + Company nav + Newsletter
- All 12 services linked
- Social icons: Twitter, LinkedIn, Instagram, GitHub

### `ScrollToTop.tsx`
- Listens to `location.pathname` changes via React Router
- Calls `window.scrollTo(0, 0)` on every navigation

---

## 🎨 Design System

### Brand Colors

```js
// tailwind.config.js
colors: {
  background:   '#001428',   // Deep navy — main page background
  surface:      '#001e3c',   // Section backgrounds, cards
  surfaceHover: '#002855',   // Hover states for surfaces
  primary:      '#00FFFF',   // Cyan — buttons, icons, highlights
  accent:       '#00CCCC',   // Darker cyan — button hover
  muted:        '#7a9ab8',   // Muted blue-grey — body text
}
```

### Typography
- **Headings / Display:** Space Grotesk — Google Fonts
- **Body text:** Inter — Google Fonts

### Reusable CSS Classes

```css
.text-gradient   /* Cyan gradient: #00FFFF → #00CCCC */
.glass-panel     /* rgba(0,30,60,0.7) + backdrop-blur-16px + cyan border */
.glow-cyan       /* Cyan box-shadow glow — buttons & CTAs */
.no-scrollbar    /* Hide scrollbar cross-browser */
```

### Animation Keyframes

```css
@keyframes scroll-up       /* Hero image columns scroll upward */
@keyframes marquee-right   /* Testimonials row moving right */
@keyframes marquee-left    /* Testimonials row moving left */
@keyframes team-slide      /* Team carousel slides left */
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+ — [nodejs.org](https://nodejs.org)
- **npm** v9+ (included with Node.js)
- **Git** — [git-scm.com](https://git-scm.com)

### Clone & Install

```bash
# Clone the repo
git clone https://github.com/detechguy48-cloud/vectorcore.git

# Enter the project directory
cd vectorcore

# Install all dependencies
npm install

# Start the development server
npm run dev
```

Then open **[http://localhost:5173](http://localhost:5173)** in your browser.

### Scripts

```bash
npm run dev       # Start dev server with hot reload (port 5173)
npm run build     # Build for production → /dist folder
npm run preview   # Preview the production build locally
npm run lint      # Run ESLint on all .ts/.tsx files
```

---

## 📦 Deployment

### Vercel (Recommended — Free)

1. Push your code to GitHub
2. Go to **[vercel.com](https://vercel.com)** → Sign in with GitHub
3. Click **"Add New Project"** → Select `vectorcore`
4. Confirm build settings:

| Setting | Value |
|---|---|
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

5. Click **Deploy** — live in ~60 seconds

**Auto-deploy:** Every `git push` to `main` automatically triggers a new deployment.

### Push Updates

```bash
git add .
git commit -m "describe your changes"
git push
```

Vercel redeploys automatically within 60 seconds.

---

## 🗓 Roadmap

| Feature | Status |
|---|---|
| EmailJS — contact form → vectorcoree@gmail.com | 🔜 Planned |
| Calendly embed — book calls on contact page | 🔜 Planned |
| Sanity CMS — manage blog posts without coding | 🔜 Planned |
| WhatsApp floating chat button | 🔜 Planned |
| AI-powered chatbot (Anthropic/OpenAI API) | 🔜 Planned |
| More blog posts | 🔜 Planned |
| Case study detail pages | 🔜 Planned |
| Dark/light mode toggle | 💭 Considering |

---

## 📬 Contact

| | |
|---|---|
| **Email** | vectorcoree@gmail.com |
| **Location** | Nigeria |
| **GitHub** | [detechguy48-cloud](https://github.com/detechguy48-cloud) |
| **Live Site** | [vectorcore.vercel.app](https://vectorcore.vercel.app) |

---

## 📄 License

© Vector Core Agency. All rights reserved.

This codebase is proprietary. Unauthorised copying, modification, or distribution is not permitted without express written consent from Vector Core Agency.

---

*Built with ❤️ by Vector Core — Nigeria's premium digital agency*

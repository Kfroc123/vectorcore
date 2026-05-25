import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRightIcon, XIcon, ExternalLinkIcon,
  MonitorIcon, ShoppingCartIcon, RocketIcon,
  BuildingIcon, CpuIcon, LayoutIcon, CheckIcon
} from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

const filters = [
  { label: 'All',          value: 'all',       icon: LayoutIcon },
  { label: 'Landing Page', value: 'landing',   icon: RocketIcon },
  { label: 'E-commerce',   value: 'ecommerce', icon: ShoppingCartIcon },
  { label: 'SaaS / App',   value: 'saas',      icon: MonitorIcon },
  { label: 'Corporate',    value: 'corporate', icon: BuildingIcon },
  { label: 'Fintech',      value: 'fintech',   icon: CpuIcon },
];

const projects = [
  {
    id: 1,
    name: 'Green Dot Bank',
    client: 'Green Dot Corporation',
    category: 'fintech',
    categoryLabel: 'Fintech',
    size: 'large',
    mockup: '/portfolio-greendot.jpg',
    tagline: 'Banking made simple, rewards made easy',
    shortDesc: 'Full website redesign for Green Dot Bank — mobile-first, conversion-optimised, built for millions of daily users.',
    problem: 'Green Dot needed a complete digital overhaul. Their existing website had confusing navigation, poor mobile performance, and a checkout flow costing them thousands of account signups daily.',
    solution: 'We rebuilt the entire site from scratch with a mobile-first approach, simplified the account opening flow to 3 steps, and introduced a dark premium design that communicated trust and modernity — with green as a confident brand anchor.',
    results: ['+340% Mobile Conversions', '2.1s → 0.6s Load Time', '+180% Account Signups', 'Lighthouse Score: 97'],
    tags: ['Fintech', 'Web Design', 'Mobile-First', 'Banking'],
    year: '2024',
  },
  {
    id: 2,
    name: 'Kupe Food Delivery',
    client: 'Kupe',
    category: 'food-delivery',
    categoryLabel: 'Food Delivery',
    size: 'medium',
    mockup: '/portfolio-app.jpg',
    tagline: 'Fast, fresh meals at your doorstep',
    shortDesc: 'Mobile-first food delivery app with real-time tracking, seamless ordering, and personalized meal recommendations.',
    problem: 'Users struggled with slow delivery apps, poor UX, and lack of real-time tracking, leading to frustration and low retention.',
    solution: 'Designed an intuitive mobile experience with fast ordering, live delivery tracking, smart recommendations, and clean UI that enhances user trust and engagement.',
    results: ['+180% Order Increase', '-50% Drop-off Rate', '3x Faster Checkout', '4.8★ App Rating'],
    tags: ['Food Delivery', 'Mobile UX', 'UI Design'],
    year: '2024',
  },
  {
    id: 3,
    name: 'Nexus AI Platform',
    client: 'Nexus Technologies',
    category: 'saas',
    categoryLabel: 'SaaS',
    size: 'medium',
    mockup: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=85',
    tagline: 'AI that works as fast as you think',
    shortDesc: 'High-converting SaaS landing page that drove 10,000 waitlist signups before product launch.',
    problem: 'Great product, but a generic template website that failed to communicate the AI value proposition — signups were 0.8% of traffic.',
    solution: 'Built a custom animation-rich landing page with interactive product demo, clear outcome-led copy, and a frictionless signup flow.',
    results: ['3× Conversion Rate', '10k+ Waitlist Day 1', 'Featured on Product Hunt', '$2M Seed Raised'],
    tags: ['SaaS', 'Landing Page', 'AI Product'],
    year: '2024',
  },
  {
    id: 4,
    name: 'Vertex Corporate',
    client: 'Vertex Consulting Group',
    category: 'corporate',
    categoryLabel: 'Corporate',
    size: 'small',
    mockup: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=85',
    tagline: 'Trusted by Fortune 500 companies',
    shortDesc: 'Premium corporate rebrand and website for a B2B consulting firm targeting enterprise clients.',
    problem: 'Website looked dated and failed to communicate the firm\'s premium positioning, causing high-value leads to bounce immediately.',
    solution: 'Created a bold, confident corporate presence with case study-led storytelling, executive team profiles, and a lead capture flow designed for enterprise buyers.',
    results: ['+200% Inbound Leads', 'Enterprise Deals ×3', '80% Bounce Rate Reduced', 'Top Google Rankings'],
    tags: ['Corporate', 'B2B', 'Rebrand'],
    year: '2023',
  },
  {
    id: 5,
    name: 'Orbit Fintech App',
    client: 'Orbit Financial',
    category: 'fintech',
    categoryLabel: 'Fintech',
    size: 'small',
    mockup: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=85',
    tagline: 'Your money, intelligently managed',
    shortDesc: 'Landing page and onboarding flow for a next-gen personal finance app with 40k downloads at launch.',
    problem: 'Complex financial product that users found intimidating — signups were low despite significant ad spend driving traffic.',
    solution: 'Simplified the value proposition to one line, built a guided interactive demo on the landing page, and designed an onboarding flow that felt like a conversation.',
    results: ['40k Day-1 Downloads', '4.8★ App Store', '-55% Onboarding Drop-off', 'Best Fintech Design Award'],
    tags: ['Fintech', 'App Landing Page', 'Onboarding'],
    year: '2023',
  },
  {
    id: 6,
    name: 'MediTrack Portal',
    client: 'MediTrack Inc.',
    category: 'saas',
    categoryLabel: 'SaaS / Healthcare',
    size: 'small',
    mockup: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=85',
    tagline: 'Healthcare administration, simplified',
    shortDesc: 'Patient management web app redesign that saved doctors 2 hours per day and eliminated training requirements.',
    problem: 'Doctors were spending more time navigating the software than with patients — a critical UX failure with real patient care consequences.',
    solution: 'Complete UX overhaul with role-based dashboards, one-click patient intake, and a simplified charting interface tested with 20 doctors before launch.',
    results: ['2hrs/day Saved per Doctor', 'Zero Training Required', 'HIPAA Compliant', '-40% Admin Errors'],
    tags: ['Healthcare', 'SaaS', 'Dashboard'],
    year: '2023',
  },
];

export function Work() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selected, setSelected] = useState<typeof projects[0] | null>(null);

  const filtered = activeFilter === 'all' ? projects : projects.filter(p => p.category === activeFilter);

  return (
    <div className="pt-32 pb-24 min-h-screen">

      {/* Header */}
      <section className="max-w-7xl mx-auto px-6 mb-16">
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          <motion.div variants={fadeUp} className="inline-block mb-5 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-sm font-medium text-primary">
            Portfolio
          </motion.div>
          <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-bold mb-5 leading-tight">
            Our <span className="text-gradient">Work</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-xl text-muted max-w-2xl">
            Real projects. Real clients. Real results. Every case study below is a business that trusted us to transform their digital presence.
          </motion.p>
        </motion.div>
      </section>

      {/* Filter tabs */}
      <section className="max-w-7xl mx-auto px-6 mb-12">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="flex flex-wrap gap-3">
          {filters.map(f => (
            <button key={f.value} onClick={() => setActiveFilter(f.value)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeFilter === f.value
                  ? 'bg-primary text-background glow-cyan'
                  : 'glass-panel text-muted hover:text-white hover:border-primary/30'
              }`}>
              <f.icon size={14} />
              {f.label}
            </button>
          ))}
        </motion.div>
      </section>

      {/* Bento Grid */}
      <section className="max-w-7xl mx-auto px-6">
        <motion.div layout initial="hidden" animate="visible" variants={stagger}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id} layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className={`group cursor-pointer ${project.size === 'large' ? 'md:col-span-2' : ''}`}
                onClick={() => setSelected(project)}
              >
                <div className="glass-panel rounded-2xl overflow-hidden hover:border-primary/30 hover:shadow-[0_8px_40px_rgba(0,255,255,0.1)] transition-all duration-500 hover:-translate-y-2 h-full">

                  {/* Image */}
                  <div className="relative overflow-hidden bg-surface"
                    style={{ aspectRatio: project.size === 'large' ? '16/9' : '4/3' }}>
                    <img
                      src={project.mockup}
                      alt={project.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      <span className="inline-flex items-center gap-2 bg-primary text-background text-sm font-bold px-5 py-2.5 rounded-full translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        View Case Study <ArrowRightIcon size={14} />
                      </span>
                    </div>
                    {/* Badges */}
                    <div className="absolute top-4 left-4">
                      <span className="bg-black/50 backdrop-blur-md text-white text-xs font-semibold px-3 py-1 rounded-full border border-white/20">{project.categoryLabel}</span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className="bg-black/50 backdrop-blur-md text-muted text-xs px-3 py-1 rounded-full border border-white/10">{project.year}</span>
                    </div>
                  </div>

                  {/* Card info */}
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div>
                        <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{project.name}</h3>
                        <p className="text-muted text-sm">{project.client}</p>
                      </div>
                      <div className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-muted group-hover:border-primary group-hover:text-primary transition-all flex-shrink-0">
                        <ExternalLinkIcon size={14} />
                      </div>
                    </div>
                    <p className="text-muted text-sm leading-relaxed mb-4">{project.shortDesc}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.results.slice(0, 2).map((r, j) => (
                        <span key={j} className="text-xs bg-primary/10 border border-primary/20 text-primary px-2.5 py-1 rounded-full font-medium">{r}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-muted">
            <p className="text-lg">More projects in this category coming soon.</p>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 mt-20">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="glass-panel p-10 md:p-14 rounded-3xl text-center border border-primary/20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-cyan-400/5 pointer-events-none" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Want results like these?</h2>
            <p className="text-muted text-lg mb-8 max-w-xl mx-auto">Every project starts with a free discovery call. Let's talk about what you're building.</p>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-primary hover:bg-accent text-background font-bold px-8 py-4 rounded-full transition-all glow-cyan hover:-translate-y-1">
              Start a Project <ArrowRightIcon size={18} />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-sm" />

            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl no-scrollbar"
              style={{ background: '#001e3c', border: '1px solid rgba(0,255,255,0.15)' }}
            >
              {/* Close */}
              <button onClick={() => setSelected(null)}
                className="absolute top-5 right-5 z-20 w-10 h-10 bg-black/60 hover:bg-black/90 rounded-full flex items-center justify-center text-white transition-colors">
                <XIcon size={18} />
              </button>

              {/* Hero image */}
              <div className="relative w-full overflow-hidden" style={{ aspectRatio: '16/8' }}>
                <img src={selected.mockup} alt={selected.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#001e3c] via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 flex flex-wrap gap-2">
                  {selected.tags.map((t, i) => (
                    <span key={i} className="bg-black/50 backdrop-blur-md text-white text-xs font-medium px-3 py-1 rounded-full border border-white/20">{t}</span>
                  ))}
                </div>
              </div>

              {/* Body */}
              <div className="p-8 md:p-12">
                <div className="mb-8">
                  <p className="text-primary text-sm font-bold uppercase tracking-widest mb-1">{selected.categoryLabel} · {selected.year}</p>
                  <h2 className="text-3xl md:text-4xl font-bold mb-1">{selected.name}</h2>
                  <p className="text-muted">{selected.client}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                  <div className="md:col-span-2 space-y-8">
                    <div className="glass-panel p-6 rounded-2xl bg-background/40 border-l-4 border-primary">
                      <p className="text-lg text-gray-200 leading-relaxed italic">"{selected.tagline}"</p>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center text-xs font-bold">!</span>
                        The Challenge
                      </h3>
                      <p className="text-muted leading-relaxed">{selected.problem}</p>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold">→</span>
                        Our Solution
                      </h3>
                      <p className="text-muted leading-relaxed">{selected.solution}</p>
                    </div>
                  </div>

                  <div className="space-y-5">
                    <div className="glass-panel p-6 rounded-2xl border border-primary/20">
                      <h3 className="text-xs font-bold uppercase tracking-widest text-primary mb-5">Key Results</h3>
                      <ul className="space-y-3">
                        {selected.results.map((r, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-sm">
                            <CheckIcon size={14} className="text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-gray-200 font-medium">{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Link to="/contact" onClick={() => setSelected(null)}
                      className="block w-full bg-primary hover:bg-accent text-background text-center font-bold py-4 rounded-xl transition-all glow-cyan">
                      Start a Similar Project
                    </Link>
                    <button onClick={() => setSelected(null)}
                      className="block w-full text-center text-muted text-sm hover:text-white transition-colors py-2">
                      ← Back to portfolio
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

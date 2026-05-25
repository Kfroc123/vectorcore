import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  CodeIcon, MonitorIcon, ZapIcon, SearchIcon, ShoppingCartIcon,
  CheckIcon, ArrowRightIcon, GlobeIcon, LayoutIcon, SmartphoneIcon, TrendingUpIcon
} from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};
const stagger = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };

const niches = [
  { icon: MonitorIcon, title: 'SaaS Landing Pages', desc: 'High-converting pages that turn visitors into paying users. Clear value props, demo sections, and social proof.', color: 'from-blue-500 to-cyan-400' },
  { icon: ShoppingCartIcon, title: 'E-commerce Stores', desc: 'Beautiful storefronts optimised for conversion — product pages, cart, and one-click checkout experiences.', color: 'from-emerald-500 to-teal-400' },
  { icon: GlobeIcon, title: 'Corporate Websites', desc: 'Professional brand presences that build trust, credibility, and drive inbound leads for B2B companies.', color: 'from-purple-500 to-violet-400' },
  { icon: SmartphoneIcon, title: 'Mobile-First Apps', desc: 'Progressive web apps and responsive sites that feel native on any device — phones, tablets, desktops.', color: 'from-pink-500 to-rose-400' },
  { icon: TrendingUpIcon, title: 'Marketing Funnels', desc: 'Full funnel experiences — ads → landing page → email capture → conversion — built to maximise ROI.', color: 'from-orange-500 to-amber-400' },
  { icon: LayoutIcon, title: 'Portfolio & Agency Sites', desc: 'Creative showcases that attract premium clients and communicate your unique value instantly.', color: 'from-indigo-500 to-blue-400' },
];

const portfolio = [
  { name: 'NexusAI Landing Page', tag: 'SaaS', result: '3x Conversions', color: 'from-blue-600 to-cyan-400', desc: 'Rebuilt from scratch with interactive demos, leading to 3× more signups.' },
  { name: 'Bloom E-commerce', tag: 'E-commerce', result: '$1.2M Revenue', color: 'from-emerald-500 to-teal-400', desc: 'Full Shopify custom theme with optimised checkout flow.' },
  { name: 'Vertex Corporate', tag: 'B2B', result: '+80% Leads', color: 'from-purple-600 to-violet-400', desc: 'Modern corporate site that doubled inbound lead generation.' },
  { name: 'Zenith App Web', tag: 'Mobile-First', result: '4.9★ Reviews', color: 'from-pink-500 to-rose-400', desc: 'PWA-first design with blazing fast load times.' },
];

const includes = [
  'Custom React / Next.js Development',
  'Responsive for all screen sizes',
  'SEO-optimised structure',
  'CMS Integration (Contentful, Sanity)',
  'Performance optimisation (90+ Lighthouse)',
  'Animation & micro-interactions',
  'A/B testing setup',
  'Analytics & tracking integration',
];

export function WebDesign() {
  return (
    <div className="pt-32 pb-20 overflow-hidden">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 mb-24 text-center">
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-sm font-medium text-primary">
            <CodeIcon size={16} /> Web Design & Development
          </motion.div>
          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Websites that <span className="text-gradient">convert</span>,<br />not just impress
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-xl text-muted max-w-2xl mx-auto mb-10">
            We build fast, beautiful, and conversion-optimised web experiences using cutting-edge tech — React, Next.js, Tailwind, and more.
          </motion.p>
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-primary hover:bg-accent text-background font-bold px-8 py-4 rounded-full font-medium transition-all glow-cyan flex items-center gap-2 justify-center">
              Start a Project <ArrowRightIcon size={18} />
            </Link>
            <a href="#portfolio" className="border border-white/10 bg-white/5 hover:bg-white/10 text-white px-8 py-4 rounded-full font-medium transition-all flex items-center gap-2 justify-center">
              View Portfolio
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* Niches */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">What We Build</h2>
          <p className="text-muted text-lg">Niched expertise across every type of web project.</p>
        </motion.div>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {niches.map((n, i) => (
            <motion.div key={i} variants={fadeInUp} className="glass-panel p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300 group">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${n.color} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
                <n.icon size={22} />
              </div>
              <h3 className="text-xl font-bold mb-3">{n.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{n.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="bg-surface border-y border-white/5 py-32 mb-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="mb-16">
            <h2 className="text-4xl font-bold mb-4">Portfolio Showcase</h2>
            <p className="text-muted text-lg">Real projects. Real results.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {portfolio.map((p, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} transition={{ delay: i * 0.1 }} className="group">
                <div className={`w-full aspect-[16/9] rounded-2xl mb-5 bg-gradient-to-br ${p.color} relative overflow-hidden flex items-end p-8`}>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500" />
                  <div className="relative z-10">
                    <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-white border border-white/20">{p.tag}</span>
                  </div>
                  <div className="absolute top-4 right-4 bg-background/80 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-accent">{p.result}</div>
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{p.name}</h3>
                <p className="text-muted text-sm">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <h2 className="text-4xl font-bold mb-6">Everything included</h2>
            <p className="text-muted text-lg mb-8 leading-relaxed">Every web project comes fully loaded — no hidden extras, no paying for add-ons that should be standard.</p>
            <ul className="space-y-4">
              {includes.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-300">
                  <CheckIcon size={18} className="text-primary flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="glass-panel p-10 rounded-3xl">
            <div className="flex items-center gap-3 mb-6">
              <ZapIcon className="text-primary" size={28} />
              <h3 className="text-2xl font-bold">Typical Timeline</h3>
            </div>
            {[
              { phase: 'Discovery & Strategy', days: '2–3 days' },
              { phase: 'Wireframes & Design', days: '5–7 days' },
              { phase: 'Development', days: '7–14 days' },
              { phase: 'QA & Launch', days: '2–3 days' },
            ].map((row, i) => (
              <div key={i} className="flex justify-between items-center py-4 border-b border-white/5 last:border-0">
                <span className="text-gray-300">{row.phase}</span>
                <span className="text-primary font-medium text-sm">{row.days}</span>
              </div>
            ))}
            <Link to="/contact" className="mt-8 w-full bg-primary hover:bg-accent text-background font-bold py-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2">
              Get a Quote <ArrowRightIcon size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-6 text-center glass-panel p-12 rounded-3xl">
        <h2 className="text-3xl font-bold mb-4">Ready to build your next website?</h2>
        <p className="text-muted mb-8">Let's create something that looks incredible and drives real results.</p>
        <Link to="/contact" className="inline-flex items-center gap-2 bg-primary hover:bg-accent text-background font-bold px-8 py-4 rounded-full text-lg font-medium transition-all">
          Book a Free Call <ArrowRightIcon size={20} />
        </Link>
      </section>
    </div>
  );
}

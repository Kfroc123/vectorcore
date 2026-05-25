import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  SparklesIcon, StarIcon, PaletteIcon, BookOpenIcon, HashIcon,
  CheckIcon, ArrowRightIcon, LayersIcon, AwardIcon, GlobeIcon
} from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};
const stagger = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };

const niches = [
  { icon: SparklesIcon, title: 'Logo & Visual Identity', desc: 'A distinctive logo system — primary, secondary, and responsive variants — built for every context.', color: 'from-orange-500 to-amber-400' },
  { icon: BookOpenIcon, title: 'Brand Guidelines', desc: 'A comprehensive brand bible covering logo usage, typography, colour, tone of voice, and dos & don\'ts.', color: 'from-pink-500 to-rose-400' },
  { icon: PaletteIcon, title: 'Colour & Typography Systems', desc: 'Harmonious colour palettes and type pairings that communicate your brand personality at a glance.', color: 'from-violet-500 to-purple-400' },
  { icon: HashIcon, title: 'Social Media Brand Kit', desc: 'Profile templates, story frames, post layouts — everything you need to show up consistently online.', color: 'from-blue-500 to-cyan-400' },
  { icon: LayersIcon, title: 'Brand Strategy', desc: 'Positioning, messaging hierarchy, and audience personas — the strategic foundation before the visuals.', color: 'from-emerald-500 to-teal-400' },
  { icon: GlobeIcon, title: 'Rebrand & Brand Refresh', desc: 'Evolve an existing identity without losing equity — strategic updates that feel fresh, not foreign.', color: 'from-indigo-500 to-blue-400' },
];

const portfolio = [
  { name: 'Orbit Web3 Wallet', tag: 'Full Brand Identity', result: '100k Downloads Day 1', color: 'from-orange-500 to-amber-400', desc: 'Complete identity for a crypto wallet balancing trust with accessibility.' },
  { name: 'Bloom Wellness', tag: 'Brand Strategy + Identity', result: 'Series A Funded', color: 'from-pink-500 to-rose-400', desc: 'Health-tech brand that helped close a $5M Series A round.' },
  { name: 'Vertex Consulting', tag: 'Rebrand', result: '+200% Inbound Leads', color: 'from-violet-600 to-purple-400', desc: 'Repositioned a B2B firm from generic to premium — tripling inbound leads.' },
  { name: 'Pulse Energy Drink', tag: 'Packaging + Brand', result: 'National Retail Launch', color: 'from-emerald-500 to-teal-400', desc: 'Bold CPG brand launched into 3,000+ retail locations nationwide.' },
];

const includes = [
  'Brand discovery & strategy workshop',
  'Moodboard & concept directions (3 options)',
  'Primary & secondary logo suite',
  'Full colour palette (primary, secondary, neutral)',
  'Typography system (2–3 typeface pairing)',
  'Brand guidelines document (PDF + Figma)',
  'Social media brand kit',
  'Business card & letterhead design',
];

export function Branding() {
  return (
    <div className="pt-32 pb-20 overflow-hidden">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 mb-24 text-center">
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 text-sm font-medium text-orange-400">
            <SparklesIcon size={16} /> Branding & Identity
          </motion.div>
          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Brands that are <span className="text-gradient">unforgettable</span>
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-xl text-muted max-w-2xl mx-auto mb-10">
            We craft cohesive brand identities from the ground up — strategy, identity, and visual language that makes you instantly recognisable in any room.
          </motion.p>
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-primary hover:bg-accent text-background font-bold px-8 py-4 rounded-full font-medium transition-all glow-cyan flex items-center gap-2 justify-center">
              Start Your Brand <ArrowRightIcon size={18} />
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
          <h2 className="text-4xl font-bold mb-4">Branding Specialties</h2>
          <p className="text-muted text-lg">From first logo to complete brand system — we do it all.</p>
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
            <p className="text-muted text-lg">Brands we've built that changed the game for our clients.</p>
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

      {/* Includes */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <h2 className="text-4xl font-bold mb-6">What's included</h2>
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
            <AwardIcon className="text-orange-400 mb-6" size={32} />
            <blockquote className="text-xl leading-relaxed text-gray-200 mb-8">
              "Our rebrand changed everything. We went from being ignored by investors to closing our Series A. The brand made us look like a category leader."
            </blockquote>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-amber-400" />
              <div>
                <div className="font-bold">Elena Rodriguez</div>
                <div className="text-muted text-sm">CEO @ Orbit</div>
              </div>
            </div>
            <Link to="/contact" className="mt-8 w-full bg-primary hover:bg-accent text-background font-bold py-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2">
              Build My Brand <ArrowRightIcon size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 text-center glass-panel p-12 rounded-3xl">
        <h2 className="text-3xl font-bold mb-4">Your brand is your first impression</h2>
        <p className="text-muted mb-8">Make it count. Let's build something your customers will remember forever.</p>
        <Link to="/contact" className="inline-flex items-center gap-2 bg-primary hover:bg-accent text-background font-bold px-8 py-4 rounded-full text-lg font-medium transition-all">
          Start Your Brand <ArrowRightIcon size={20} />
        </Link>
      </section>
    </div>
  );
}

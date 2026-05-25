import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  PenToolIcon, SmartphoneIcon, LayoutIcon, UsersIcon, BarChartIcon,
  CheckIcon, ArrowRightIcon, EyeIcon, MousePointerIcon, StarIcon
} from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};
const stagger = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };

const niches = [
  { icon: SmartphoneIcon, title: 'Mobile App Design', desc: 'iOS & Android native experiences — onboarding flows, dashboards, navigation patterns users love.', color: 'from-blue-500 to-cyan-400' },
  { icon: LayoutIcon, title: 'SaaS Dashboard Design', desc: 'Complex data-heavy interfaces simplified. We design dashboards users actually understand and enjoy.', color: 'from-indigo-500 to-blue-400' },
  { icon: UsersIcon, title: 'User Research & Testing', desc: 'We validate before we design. Surveys, interviews, usability tests to make sure we solve real problems.', color: 'from-violet-500 to-purple-400' },
  { icon: BarChartIcon, title: 'CRO & UX Audits', desc: 'We analyse your existing product, find where users drop off, and fix the leaks — fast.', color: 'from-emerald-500 to-teal-400' },
  { icon: EyeIcon, title: 'Design Systems', desc: 'Scalable component libraries in Figma that keep your product consistent as it grows.', color: 'from-pink-500 to-rose-400' },
  { icon: MousePointerIcon, title: 'Interactive Prototypes', desc: 'Click-through, fully interactive Figma prototypes for user testing and investor presentations.', color: 'from-orange-500 to-amber-400' },
];

const portfolio = [
  { name: 'Fintech Dashboard Redesign', tag: 'SaaS', result: '+45% Retention', color: 'from-blue-600 to-cyan-400', desc: 'Complete UX overhaul reducing task completion time by 60%.' },
  { name: 'MediTrack Patient App', tag: 'Healthcare', result: '-30% Drop-off', color: 'from-indigo-600 to-blue-400', desc: 'Intuitive patient portal redesign with HIPAA-compliant UX.' },
  { name: 'Orbit Analytics Platform', tag: 'Data Dashboard', result: '0 Support Tickets', color: 'from-violet-600 to-purple-400', desc: 'Complex analytics dashboard users can operate without training.' },
  { name: 'Pulse Fitness App', tag: 'Mobile', result: '4.8★ App Store', color: 'from-pink-500 to-rose-400', desc: 'Health tracking app with gamified onboarding and daily check-ins.' },
];

const includes = [
  'User personas & journey mapping',
  'Wireframes (lo-fi & hi-fi)',
  'High-fidelity Figma designs',
  'Interactive prototype',
  'Design system & component library',
  'Usability testing & iteration',
  'Developer handoff (Zeplin/Figma)',
  'Accessibility (WCAG 2.1 AA)',
];

export function UIUXDesign() {
  return (
    <div className="pt-32 pb-20 overflow-hidden">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 mb-24 text-center">
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-sm font-medium text-blue-400">
            <PenToolIcon size={16} /> UI/UX Design
          </motion.div>
          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Interfaces users <span className="text-gradient">love</span> to use
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-xl text-muted max-w-2xl mx-auto mb-10">
            We research, wireframe, prototype, and design pixel-perfect interfaces that reduce churn, increase conversion, and make your product a joy to use.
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

      {/* Process Steps */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Our UX Process</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { num: '01', title: 'Discover', desc: 'Research users, competitors, and business goals.' },
            { num: '02', title: 'Define', desc: 'Synthesise insights into clear design requirements.' },
            { num: '03', title: 'Design', desc: 'Wireframes → Hi-fi designs → Interactive prototype.' },
            { num: '04', title: 'Deliver', desc: 'Test, iterate, and hand off developer-ready files.' },
          ].map((step, i) => (
            <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} transition={{ delay: i * 0.1 }} className="glass-panel p-8 rounded-2xl text-center">
              <div className="text-5xl font-display font-bold text-primary/20 mb-4">{step.num}</div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-muted text-sm">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Niches */}
      <section className="bg-surface border-y border-white/5 py-32 mb-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">UI/UX Specialties</h2>
            <p className="text-muted text-lg">Deep expertise across every type of digital product.</p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {niches.map((n, i) => (
              <motion.div key={i} variants={fadeInUp} className="glass-panel p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300 group bg-background/50">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${n.color} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
                  <n.icon size={22} />
                </div>
                <h3 className="text-xl font-bold mb-3">{n.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{n.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="max-w-7xl mx-auto px-6 mb-32">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="mb-16">
          <h2 className="text-4xl font-bold mb-4">Portfolio Showcase</h2>
          <p className="text-muted text-lg">Products we've designed that users can't stop using.</p>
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
            <StarIcon className="text-blue-400 mb-6" size={32} />
            <blockquote className="text-xl leading-relaxed text-gray-200 mb-8">
              "They redesigned our entire dashboard in 3 weeks. User retention jumped 45% in the following month. Worth every penny."
            </blockquote>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400" />
              <div>
                <div className="font-bold">Sarah Jenkins</div>
                <div className="text-muted text-sm">CPO @ TechFlow</div>
              </div>
            </div>
            <Link to="/contact" className="mt-8 w-full bg-primary hover:bg-accent text-background font-bold py-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2">
              Get a Quote <ArrowRightIcon size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 text-center glass-panel p-12 rounded-3xl">
        <h2 className="text-3xl font-bold mb-4">Ready to transform your product?</h2>
        <p className="text-muted mb-8">Great UX pays for itself — let's make your product one users rave about.</p>
        <Link to="/contact" className="inline-flex items-center gap-2 bg-primary hover:bg-accent text-background font-bold px-8 py-4 rounded-full text-lg font-medium transition-all">
          Book a Free UX Audit <ArrowRightIcon size={20} />
        </Link>
      </section>
    </div>
  );
}

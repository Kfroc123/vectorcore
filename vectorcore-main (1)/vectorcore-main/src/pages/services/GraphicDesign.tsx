import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ImageIcon, PrinterIcon, PackageIcon, NewspaperIcon, PresentationIcon,
  CheckIcon, ArrowRightIcon, PaletteIcon, FramerIcon, StarIcon
} from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};
const stagger = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };

const niches = [
  { icon: PrinterIcon, title: 'Print & Editorial', desc: 'Brochures, magazines, catalogues, posters, flyers — print-ready files that look stunning in real life.', color: 'from-red-500 to-orange-400' },
  { icon: PackageIcon, title: 'Packaging Design', desc: 'Product packaging that jumps off the shelf — labels, boxes, pouches, and unboxing experiences.', color: 'from-amber-500 to-yellow-400' },
  { icon: NewspaperIcon, title: 'Social Media Graphics', desc: 'Consistent, on-brand visual content for Instagram, LinkedIn, Twitter, and all major platforms.', color: 'from-pink-500 to-rose-400' },
  { icon: PresentationIcon, title: 'Pitch Decks', desc: 'Investor-grade presentation design that tells your story with clarity, impact, and style.', color: 'from-violet-500 to-purple-400' },
  { icon: ImageIcon, title: 'Digital Ads & Banners', desc: 'High-converting ad creatives for Google, Meta, and display networks — in every required size.', color: 'from-blue-500 to-cyan-400' },
  { icon: PaletteIcon, title: 'Illustration & Iconography', desc: 'Custom illustration styles and icon sets that make your brand completely unique and recognisable.', color: 'from-emerald-500 to-teal-400' },
];

const portfolio = [
  { name: 'Radiant Skincare Packaging', tag: 'Packaging', result: '+200% Shelf Sales', color: 'from-amber-500 to-yellow-400', desc: 'Premium packaging redesign for a luxury skincare line.' },
  { name: 'Nexus Pitch Deck', tag: 'Presentation', result: '$2M Raised', color: 'from-violet-600 to-purple-400', desc: '45-slide investor deck that secured Series A funding.' },
  { name: 'Bloom Social Campaign', tag: 'Social Media', result: '5M Impressions', color: 'from-pink-500 to-rose-400', desc: '3-month visual campaign across Instagram & TikTok.' },
  { name: 'TechFlow Ad Creatives', tag: 'Digital Ads', result: '4.2× ROAS', color: 'from-blue-500 to-cyan-400', desc: 'Multi-format ad suite across Google and Meta platforms.' },
];

const includes = [
  'Source files delivered (AI, PSD, Figma)',
  'Print-ready and web-optimised exports',
  'Multiple format variations',
  'Unlimited revisions during design phase',
  'Brand consistency across all assets',
  'Typography & colour system adherence',
  'Commercial license for all deliverables',
  'Rush delivery available',
];

export function GraphicDesign() {
  return (
    <div className="pt-32 pb-20 overflow-hidden">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 mb-24 text-center">
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-sm font-medium text-amber-400">
            <PaletteIcon size={16} /> Graphic Design
          </motion.div>
          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Design that <span className="text-gradient">stops</span> the scroll
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-xl text-muted max-w-2xl mx-auto mb-10">
            From packaging to pitch decks, we craft visuals that communicate instantly, resonate deeply, and make your brand impossible to ignore.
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
          <h2 className="text-4xl font-bold mb-4">Graphic Design Specialties</h2>
          <p className="text-muted text-lg">Every visual touchpoint, covered.</p>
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
            <p className="text-muted text-lg">Designs that performed as good as they looked.</p>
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

      {/* What's Included + CTA */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <h2 className="text-4xl font-bold mb-6">What you get</h2>
            <p className="text-muted text-lg mb-8 leading-relaxed">Every graphic design project is delivered with everything you need — source files, exports, and a style guide.</p>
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
            <StarIcon className="text-amber-400 mb-6" size={32} />
            <blockquote className="text-xl leading-relaxed text-gray-200 mb-8">
              "The packaging design they created for us increased our retail sales by 200% in the first quarter. Customers kept telling us they bought it because it looked premium."
            </blockquote>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-yellow-400" />
              <div>
                <div className="font-bold">Lisa Okonkwo</div>
                <div className="text-muted text-sm">Founder, Radiant Skincare</div>
              </div>
            </div>
            <Link to="/contact" className="mt-8 w-full bg-primary hover:bg-accent text-background font-bold py-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2">
              Get a Quote <ArrowRightIcon size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 text-center glass-panel p-12 rounded-3xl">
        <h2 className="text-3xl font-bold mb-4">Let's make something beautiful</h2>
        <p className="text-muted mb-8">Great design is the difference between being remembered and being ignored.</p>
        <Link to="/contact" className="inline-flex items-center gap-2 bg-primary hover:bg-accent text-background font-bold px-8 py-4 rounded-full text-lg font-medium transition-all">
          Start Your Project <ArrowRightIcon size={20} />
        </Link>
      </section>
    </div>
  );
}

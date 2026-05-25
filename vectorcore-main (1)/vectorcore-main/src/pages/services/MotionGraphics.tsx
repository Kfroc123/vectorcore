import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  VideoIcon, PlayIcon, XIcon, FilmIcon, MonitorIcon, SmartphoneIcon,
  CheckIcon, ArrowRightIcon, ZapIcon, StarIcon
} from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};
const stagger = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };

const niches = [
  { icon: FilmIcon, title: 'Product Explainer Videos', desc: '60–90 second animated videos that explain complex products simply, boosting signups and reducing churn.', color: 'from-emerald-500 to-teal-400' },
  { icon: MonitorIcon, title: 'UI Micro-interactions', desc: 'The subtle animations inside your app — button hovers, loading states, transitions — that make it feel alive.', color: 'from-blue-500 to-cyan-400' },
  { icon: SmartphoneIcon, title: 'Social Media Video Ads', desc: 'Scroll-stopping short-form video ads for Instagram Reels, TikTok, and YouTube Shorts.', color: 'from-pink-500 to-rose-400' },
  { icon: ZapIcon, title: 'Logo Animation', desc: 'Bring your logo to life with a signature animated sting — perfect for intros, outros, and brand videos.', color: 'from-amber-500 to-yellow-400' },
  { icon: VideoIcon, title: 'Lottie Animations', desc: 'Lightweight, scalable JSON animations for web and mobile — onboarding flows, empty states, success screens.', color: 'from-violet-500 to-purple-400' },
  { icon: PlayIcon, title: '3D Motion Graphics', desc: 'Cinematic 3D renders and animations for product launches, brand films, and premium marketing campaigns.', color: 'from-indigo-500 to-blue-400' },
];

const videos = [
  {
    name: 'Nexus AI — Product Explainer',
    tag: 'Explainer Video',
    result: '10k Waitlist',
    color: 'from-blue-600 to-cyan-400',
    desc: '90-second animated explainer that drove 10,000 waitlist signups at launch.',
    embedId: 'dQw4w9WgXcQ',
  },
  {
    name: 'Pulse Fitness — App Demo',
    tag: 'UI Animation',
    result: '-80% Drop-off',
    color: 'from-emerald-500 to-teal-400',
    desc: 'Animated onboarding flow that reduced user drop-off by 80%.',
    embedId: 'dQw4w9WgXcQ',
  },
  {
    name: 'Radiant — Social Ad Campaign',
    tag: 'Social Video Ad',
    result: '5M Impressions',
    color: 'from-pink-500 to-rose-400',
    desc: 'Series of 15-second product ads that went viral on Instagram Reels.',
    embedId: 'dQw4w9WgXcQ',
  },
  {
    name: 'Orbit — Logo Animation',
    tag: 'Logo Sting',
    result: 'Brand Launch',
    color: 'from-amber-500 to-yellow-400',
    desc: 'Cinematic 3D logo reveal used across all brand touchpoints.',
    embedId: 'dQw4w9WgXcQ',
  },
];

const includes = [
  'Storyboard & concept development',
  'Voiceover sourcing & direction',
  'Original music & sound design',
  'Multiple aspect ratios (16:9, 9:16, 1:1)',
  'Lottie & web-ready exports',
  'MP4, MOV, GIF deliverables',
  '2 rounds of revisions',
  'Rush delivery available',
];

export function MotionGraphics() {
  const [activeVideo, setActiveVideo] = useState<typeof videos[0] | null>(null);

  return (
    <div className="pt-32 pb-20 overflow-hidden">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 mb-24 text-center">
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-sm font-medium text-emerald-400">
            <VideoIcon size={16} /> Motion Graphics
          </motion.div>
          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Motion that <span className="text-gradient">mesmerises</span>
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-xl text-muted max-w-2xl mx-auto mb-10">
            From product explainers to UI micro-interactions to viral social ads — we bring your brand to life through the power of motion.
          </motion.p>
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-primary hover:bg-accent text-background font-bold px-8 py-4 rounded-full font-medium transition-all glow-cyan flex items-center gap-2 justify-center">
              Start a Project <ArrowRightIcon size={18} />
            </Link>
            <a href="#portfolio" className="border border-white/10 bg-white/5 hover:bg-white/10 text-white px-8 py-4 rounded-full font-medium transition-all flex items-center gap-2 justify-center">
              Watch Our Work
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* Niches */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Motion Specialties</h2>
          <p className="text-muted text-lg">Every type of motion work, delivered at the highest level.</p>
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

      {/* VIDEO Portfolio */}
      <section id="portfolio" className="bg-surface border-y border-white/5 py-32 mb-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="mb-16">
            <h2 className="text-4xl font-bold mb-4">Video Portfolio</h2>
            <p className="text-muted text-lg">Click to watch — real motion work, real results.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {videos.map((v, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} transition={{ delay: i * 0.1 }} className="group cursor-pointer" onClick={() => setActiveVideo(v)}>
                <div className={`w-full aspect-video rounded-2xl mb-5 bg-gradient-to-br ${v.color} relative overflow-hidden flex items-center justify-center`}>
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-500" />
                  {/* Play button */}
                  <motion.div whileHover={{ scale: 1.1 }} className="relative z-10 w-20 h-20 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center">
                    <PlayIcon size={32} className="text-white ml-1" fill="white" />
                  </motion.div>
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-white border border-white/20">{v.tag}</span>
                  </div>
                  <div className="absolute top-4 right-4 bg-background/80 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-accent">{v.result}</div>
                  <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-white/80 text-xs font-medium">Click to watch</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{v.name}</h3>
                <p className="text-muted text-sm">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Modal */}
      <AnimatePresence>
        {activeVideo && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveVideo(null)} className="absolute inset-0 bg-black/90 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="relative w-full max-w-4xl z-10">
              <button onClick={() => setActiveVideo(null)} className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                <XIcon size={20} />
              </button>
              <div className="aspect-video rounded-2xl overflow-hidden bg-black">
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${activeVideo.embedId}?autoplay=1`}
                  title={activeVideo.name}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
              <div className="mt-4 flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold">{activeVideo.name}</h3>
                  <p className="text-muted text-sm mt-1">{activeVideo.desc}</p>
                </div>
                <span className="text-accent font-bold text-sm bg-background px-3 py-1 rounded-full border border-white/10">{activeVideo.result}</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Includes */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <h2 className="text-4xl font-bold mb-6">What's delivered</h2>
            <p className="text-muted text-lg mb-8">Every motion project is fully produced — concept, animation, sound, and export-ready files.</p>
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
            <StarIcon className="text-emerald-400 mb-6" size={32} />
            <blockquote className="text-xl leading-relaxed text-gray-200 mb-8">
              "The explainer video they made for our product launch was so good, it went viral. 5 million impressions in the first week."
            </blockquote>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-teal-400" />
              <div>
                <div className="font-bold">James Liu</div>
                <div className="text-muted text-sm">VP Design @ Catalyst</div>
              </div>
            </div>
            <Link to="/contact" className="mt-8 w-full bg-primary hover:bg-accent text-background font-bold py-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2">
              Get a Quote <ArrowRightIcon size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 text-center glass-panel p-12 rounded-3xl">
        <h2 className="text-3xl font-bold mb-4">Ready to bring your brand to life?</h2>
        <p className="text-muted mb-8">Motion is the most powerful communication tool you're not using yet.</p>
        <Link to="/contact" className="inline-flex items-center gap-2 bg-primary hover:bg-accent text-background font-bold px-8 py-4 rounded-full text-lg font-medium transition-all">
          Start a Motion Project <ArrowRightIcon size={20} />
        </Link>
      </section>
    </div>
  );
}

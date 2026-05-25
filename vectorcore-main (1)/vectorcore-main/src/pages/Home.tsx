import React, { useState, useEffect, useRef } from 'react';
import { TeamSlider } from '../components/TeamSlider';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useInView, useMotionValue, useSpring } from 'framer-motion';
import {
  ArrowRightIcon, PenToolIcon, VideoIcon, CodeIcon, SparklesIcon,
  CpuIcon, ZapIcon, AwardIcon, UsersIcon, CheckCircle2Icon, MonitorIcon,
  WalletIcon, HeartPulseIcon, ShoppingCartIcon, GraduationCapIcon,
  BuildingIcon, ChevronDownIcon, TrendingUpIcon, XIcon, CheckIcon,
  BarChartIcon, BookOpenIcon, LightbulbIcon, CalendarIcon, RefreshCwIcon,
  AlertCircleIcon
} from 'lucide-react';

/* ─── Animation variants ─── */
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};
const fadeInLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};
const fadeInRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

/* ─── Animated Counter ─── */
function AnimatedCounter({ target, suffix = '', prefix = '' }: { target: number; suffix?: string; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { stiffness: 60, damping: 20 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (inView) motionVal.set(target);
  }, [inView, target, motionVal]);

  useEffect(() => {
    return spring.on('change', (v) => setDisplay(Math.round(v)));
  }, [spring]);

  return <span ref={ref}>{prefix}{display}{suffix}</span>;
}

/* ─── FAQ Item ─── */
function FAQItem({ faq }: { faq: { q: string; a: string } }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <motion.div variants={fadeInUp} className="glass-panel rounded-2xl overflow-hidden">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full flex items-center justify-between p-6 text-left focus:outline-none">
        <span className="font-bold text-lg pr-4">{faq.q}</span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDownIcon className="text-primary flex-shrink-0" size={24} />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden">
            <p className="px-6 pb-6 text-muted leading-relaxed">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function Home() {
  return (
    <div className="w-full overflow-hidden">

      {/* ═══════════════════════════════════════════════════
          HERO SECTION
      ═══════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center pt-20 pb-10 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ scale: [1, 1.08, 1], opacity: [0.10, 0.18, 0.10] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary rounded-full blur-[120px]" />
          <motion.div
            animate={{ scale: [1, 1.12, 1], opacity: [0.12, 0.20, 0.12] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary rounded-full blur-[120px]" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial="hidden" animate="visible" variants={staggerContainer}
              className="text-center lg:text-left lg:col-span-7">
              <motion.div variants={fadeInUp} className="inline-block mb-6 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 backdrop-blur-sm text-sm font-medium text-primary">
                Digital Agency for the Future
              </motion.div>
              <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                We build <span className="text-gradient">high-converting</span>{' '}
                digital experiences for modern brands
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-xl text-muted mb-10 max-w-xl mx-auto lg:mx-0">
                UI/UX • Motion • AI • Web Design
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link to="/contact" className="w-full sm:w-auto bg-primary hover:bg-accent text-background font-bold px-8 py-4 rounded-full text-lg transition-all glow-cyan flex items-center justify-center gap-2 hover:-translate-y-1">
                  Book a Call <ArrowRightIcon size={20} />
                </Link>
                <Link to="/work" className="w-full sm:w-auto bg-surface hover:bg-surfaceHover border border-primary/30 text-white px-8 py-4 rounded-full hover:border-primary text-lg transition-all flex items-center justify-center">
                  View Work
                </Link>
              </motion.div>
            </motion.div>

            <div className="hidden lg:block relative h-[820px] w-full overflow-hidden lg:col-span-5">
              {/* Top fade */}
              <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-b from-background to-transparent z-10 pointer-events-none" />
              {/* Bottom fade */}
              <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none" />

              <div className="grid grid-cols-2 gap-4 transform rotate-[-4deg] scale-110 origin-center">

                {/* Column 1 — scrolls up */}
                <div className="flex flex-col gap-4 animate-scroll-up">
                  {[
                    { img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=85', label: 'SaaS Dashboard' },
                    { img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=85', label: 'Mobile App' },
                    { img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=85', label: 'Landing Page' },
                    { img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&q=85', label: 'Fintech App' },
                    { img: 'https://images.unsplash.com/photo-1587440871875-191322ee64b0?w=600&q=85', label: 'UX Design' },
                    { img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=85', label: 'UI Components' },
                    /* duplicate for seamless loop */
                    { img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=85', label: 'SaaS Dashboard' },
                    { img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=85', label: 'Mobile App' },
                    { img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=85', label: 'Landing Page' },
                    { img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&q=85', label: 'Fintech App' },
                    { img: 'https://images.unsplash.com/photo-1587440871875-191322ee64b0?w=600&q=85', label: 'UX Design' },
                    { img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=85', label: 'UI Components' },
                  ].map((item, i) => (
                    <div key={i} className="relative rounded-2xl overflow-hidden flex-shrink-0 group">
                      <img
                        src={item.img}
                        alt={item.label}
                        className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3">
                        <span className="bg-black/40 backdrop-blur-md text-white text-xs font-semibold px-3 py-1 rounded-full border border-white/20">
                          {item.label}
                        </span>
                      </div>
                      {/* Cyan glow border on hover */}
                      <div className="absolute inset-0 rounded-2xl border border-primary/0 group-hover:border-primary/40 transition-colors duration-500" />
                    </div>
                  ))}
                </div>

                {/* Column 2 — scrolls up slower, offset */}
                <div className="flex flex-col gap-4 animate-scroll-up-slow" style={{ marginTop: '80px' }}>
                  {[
                    { img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=85', label: 'Analytics Platform' },
                    { img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=85',   label: 'E-commerce Store' },
                    { img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=85', label: 'Web Development' },
                    { img: 'https://images.unsplash.com/photo-1616763355548-1b606f439f86?w=600&q=85', label: 'Mobile UI' },
                    { img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=85', label: 'Brand Identity' },
                    { img: 'https://images.unsplash.com/photo-1636633762833-5d1658f1e29b?w=600&q=85', label: 'Visual Design' },
                    /* duplicate */
                    { img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=85', label: 'Analytics Platform' },
                    { img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=85',   label: 'E-commerce Store' },
                    { img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=85', label: 'Web Development' },
                    { img: 'https://images.unsplash.com/photo-1616763355548-1b606f439f86?w=600&q=85', label: 'Mobile UI' },
                    { img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=85', label: 'Brand Identity' },
                    { img: 'https://images.unsplash.com/photo-1636633762833-5d1658f1e29b?w=600&q=85', label: 'Visual Design' },
                  ].map((item, i) => (
                    <div key={i} className="relative rounded-2xl overflow-hidden flex-shrink-0 group">
                      <img
                        src={item.img}
                        alt={item.label}
                        className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3">
                        <span className="bg-black/40 backdrop-blur-md text-white text-xs font-semibold px-3 py-1 rounded-full border border-white/20">
                          {item.label}
                        </span>
                      </div>
                      <div className="absolute inset-0 rounded-2xl border border-primary/0 group-hover:border-primary/40 transition-colors duration-500" />
                    </div>
                  ))}
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          ANIMATED STATS
      ═══════════════════════════════════════════════════ */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: 150, suffix: '+', label: 'Projects Delivered' },
              { value: 50,  suffix: '+', label: 'Happy Clients' },
              { value: 98,  suffix: '%', label: 'Client Satisfaction' },
              { value: 2,   suffix: ' wks', label: 'Avg. Delivery Time' },
            ].map((stat, i) => (
              <motion.div key={i} variants={fadeInUp} className="glass-panel p-8 rounded-2xl text-center hover:-translate-y-1 transition-transform duration-300">
                <div className="text-4xl md:text-5xl font-display font-bold text-primary mb-2">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-muted font-medium uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          STRATEGY SECTION
      ═══════════════════════════════════════════════════ */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px]" />
        </div>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInLeft}>
              <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-sm font-medium text-primary">
                Our Approach
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                We don't just design.<br />We <span className="text-gradient">solve business problems.</span>
              </h2>
              <p className="text-muted text-lg leading-relaxed mb-6">
                Every pixel we place has a purpose. We combine design psychology, data, and strategy to build digital products that don't just look good — they perform.
              </p>
              <p className="text-muted leading-relaxed mb-8">
                Before we open a design tool, we study your users, your market, and your goals. Great design is invisible — what clients notice is the result.
              </p>
              <Link to="/how-it-works" className="inline-flex items-center gap-2 text-primary font-medium hover:gap-4 transition-all">
                See how we work <ArrowRightIcon size={18} />
              </Link>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 gap-4">
              {[
                { icon: '🧠', title: 'User Psychology', desc: 'We study how your target users think, behave, and decide — then design experiences that guide them to action naturally.' },
                { icon: '📊', title: 'Data-Driven Design', desc: 'Every design decision is backed by analytics, heatmaps, and user testing. No guesswork, only evidence.' },
                { icon: '🎯', title: 'Conversion Optimisation', desc: 'We design with your business goal in mind — whether that\'s signups, sales, or retained users. Results are measurable.' },
              ].map((p, i) => (
                <motion.div key={i} variants={fadeInUp} className="glass-panel p-6 rounded-2xl flex gap-5 items-start hover:-translate-y-1 transition-transform duration-300 group">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-2xl flex-shrink-0 group-hover:scale-110 transition-transform">
                    {p.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1">{p.title}</h3>
                    <p className="text-muted text-sm leading-relaxed">{p.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          SERVICES SNAPSHOT
      ═══════════════════════════════════════════════════ */}
      <section className="py-32 relative bg-surface border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={fadeInUp} className="mb-16 md:flex justify-between items-end">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Capabilities</h2>
              <p className="text-muted text-lg">Everything you need to scale your digital presence, under one roof.</p>
            </div>
            <Link to="/services" className="hidden md:flex items-center gap-2 text-primary hover:text-white transition-colors font-medium hover:gap-4">
              View all services <ArrowRightIcon size={20} />
            </Link>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: PenToolIcon,  title: 'UI/UX Design',   desc: 'Intuitive, conversion-focused interfaces that users love.',        path: '/services/ui-ux' },
              { icon: VideoIcon,    title: 'Motion Graphics', desc: 'Engaging animations that explain your product perfectly.',         path: '/services/motion' },
              { icon: CodeIcon,     title: 'Web Design',      desc: 'Lightning-fast, responsive websites built to scale.',              path: '/services/web-design' },
              { icon: SparklesIcon, title: 'Branding',        desc: 'Memorable identities that stand out in crowded markets.',          path: '/services/branding' },
              { icon: CpuIcon,      title: 'AI Solutions',    desc: 'Smart integrations to automate and enhance your workflows.',       path: '/services/ai' },
              { icon: PenToolIcon,  title: 'Graphic Design',  desc: 'Print, packaging, social media & ads that stop the scroll.',      path: '/services/graphic-design' },
            ].map((service, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <Link to={service.path} className="block h-full glass-panel p-8 rounded-2xl hover:-translate-y-2 transition-all duration-300 group bg-background/50 hover:border-primary/30 hover:shadow-[0_8px_30px_rgba(0,255,255,0.08)]">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-primary/20 transition-all">
                    <service.icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
                  <p className="text-muted leading-relaxed">{service.desc}</p>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          INDUSTRIES
      ═══════════════════════════════════════════════════ */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Industries We Serve</h2>
            <p className="text-muted text-lg max-w-2xl mx-auto">Deep expertise across sectors that demand excellence.</p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { icon: WalletIcon,        label: 'Fintech' },
              { icon: HeartPulseIcon,    label: 'Healthcare' },
              { icon: ShoppingCartIcon,  label: 'E-commerce' },
              { icon: GraduationCapIcon, label: 'EdTech' },
              { icon: BuildingIcon,      label: 'Enterprise' },
              { icon: CpuIcon,           label: 'AI / SaaS' },
            ].map((ind, i) => (
              <motion.div key={i} variants={fadeInUp} className="glass-panel p-6 rounded-2xl text-center hover:-translate-y-2 transition-all duration-300 group cursor-default hover:border-primary/30">
                <ind.icon className="mx-auto mb-3 text-primary group-hover:scale-125 transition-transform" size={28} />
                <p className="text-sm font-medium">{ind.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          FEATURED WORK
      ═══════════════════════════════════════════════════ */}
      <section className="py-32 bg-surface border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Work</h2>
            <p className="text-muted text-lg">Recent projects that drove real results.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {[
              { name: 'Fintech Dashboard',    tag: 'UI/UX Design',    result: '+45% User Retention', color: 'from-blue-600 to-cyan-400' },
              { name: 'AI SaaS Landing Page', tag: 'Web Design',      result: '3x Conversion Rate',  color: 'from-purple-600 to-pink-400' },
              { name: 'E-commerce App',       tag: 'Mobile Design',   result: '$2M+ Generated',      color: 'from-emerald-500 to-teal-400' },
              { name: 'Crypto Wallet Brand',  tag: 'Branding',        result: 'Successful Launch',   color: 'from-orange-500 to-yellow-400' },
            ].map((work, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} transition={{ delay: i * 0.1 }}>
                <Link to="/work" className="block group">
                  <motion.div
                    whileHover={{ rotateX: 3, rotateY: -3, scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className={`w-full aspect-[4/3] rounded-2xl mb-6 bg-gradient-to-br ${work.color} overflow-hidden relative`}>
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg border border-white/20">
                        <span className="text-white font-medium text-sm">View Case Study →</span>
                      </div>
                    </div>
                  </motion.div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{work.name}</h3>
                      <p className="text-muted">{work.tag}</p>
                    </div>
                    <div className="bg-background border border-primary/20 px-3 py-1 rounded-full text-sm font-medium text-primary">{work.result}</div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/work" className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-primary/30 text-white px-8 py-4 rounded-full hover:border-primary text-lg font-medium transition-all">
              View All Work <ArrowRightIcon size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          MID-PAGE CTA #1
      ═══════════════════════════════════════════════════ */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="flex flex-col md:flex-row items-center justify-between gap-6 glass-panel p-8 rounded-2xl border border-primary/20">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-2">Have a project in mind?</h3>
              <p className="text-muted">Most clients get a response within 2 hours. Let's talk.</p>
            </div>
            <Link to="/contact" className="flex-shrink-0 bg-primary hover:bg-accent text-background font-bold px-8 py-4 rounded-full transition-all glow-cyan flex items-center gap-2 hover:-translate-y-1">
              Book a Free Call <ArrowRightIcon size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          BEFORE vs AFTER
      ═══════════════════════════════════════════════════ */}
      <section className="py-32 bg-surface border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
            <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-sm font-medium text-primary">Transformation</div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Before <span className="text-muted">vs</span> After</h2>
            <p className="text-muted text-lg max-w-2xl mx-auto">Real results from clients who made the switch to Vector Core.</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              {
                project: 'Fintech Dashboard',
                before: { label: 'Before', points: ['Confusing navigation', 'High drop-off rate', '2.1s load time', 'Low mobile usage'] },
                after:  { label: 'After',  points: ['Intuitive user flow', '+45% retention',     '0.8s load time', '3× mobile sessions'] },
                color: 'from-blue-600 to-cyan-400',
              },
              {
                project: 'E-commerce Storefront',
                before: { label: 'Before', points: ['Poor product pages', '1.2% conversion rate', 'Cluttered checkout', 'Slow images'] },
                after:  { label: 'After',  points: ['Premium product UX', '4.1% conversion rate', '1-step checkout',  'WebP images -70% size'] },
                color: 'from-emerald-500 to-teal-400',
              },
              {
                project: 'SaaS Landing Page',
                before: { label: 'Before', points: ['Generic template', 'Low sign-up rate', 'No clear CTA',   'Weak copywriting'] },
                after:  { label: 'After',  points: ['Custom design',   '3× conversion rate', 'Clear funnels',  'Outcome-led copy'] },
                color: 'from-violet-600 to-purple-400',
              },
            ].map((item, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} transition={{ delay: i * 0.1 }} className="glass-panel rounded-2xl overflow-hidden">
                <div className={`h-2 bg-gradient-to-r ${item.color}`} />
                <div className="p-6">
                  <h3 className="font-bold text-lg mb-5 text-center">{item.project}</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <XIcon size={14} className="text-red-400" />
                        <span className="text-red-400 text-xs font-bold uppercase tracking-wider">Before</span>
                      </div>
                      <ul className="space-y-2">
                        {item.before.points.map((pt, j) => (
                          <li key={j} className="text-xs text-muted flex items-start gap-1.5">
                            <span className="text-red-500 mt-0.5 flex-shrink-0">—</span>{pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <CheckIcon size={14} className="text-primary" />
                        <span className="text-primary text-xs font-bold uppercase tracking-wider">After</span>
                      </div>
                      <ul className="space-y-2">
                        {item.after.points.map((pt, j) => (
                          <li key={j} className="text-xs text-gray-300 flex items-start gap-1.5">
                            <span className="text-primary mt-0.5 flex-shrink-0">✓</span>{pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          RESULTS BREAKDOWN
      ═══════════════════════════════════════════════════ */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
            <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-sm font-medium text-primary">Proven Results</div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Numbers that speak</h2>
            <p className="text-muted text-lg">Every metric is tied to a real project — no estimates.</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="space-y-6">
              {[
                { label: 'Average Conversion Rate Increase', value: 180, color: 'bg-primary' },
                { label: 'Average Load Time Reduction',      value: 65,  color: 'bg-cyan-400' },
                { label: 'Average User Retention Boost',     value: 42,  color: 'bg-teal-400' },
                { label: 'Client Satisfaction Score',        value: 98,  color: 'bg-emerald-400' },
              ].map((bar, i) => (
                <motion.div key={i} variants={fadeInUp} className="glass-panel p-6 rounded-2xl">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-sm font-medium text-gray-300">{bar.label}</span>
                    <span className="text-primary font-bold text-lg"><AnimatedCounter target={bar.value} suffix="%" /></span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${Math.min(bar.value, 100)}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: i * 0.15, ease: 'easeOut' }}
                      className={`h-full ${bar.color} rounded-full`} />
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-2 gap-4">
              {[
                { num: 150, suffix: '+', label: 'Projects shipped', icon: '🚀' },
                { num: 3,   suffix: '×',  label: 'Avg. conversion lift', icon: '📈' },
                { num: 50,  suffix: '+',  label: 'Brands elevated', icon: '🏆' },
                { num: 2,   suffix: 'wk', label: 'Avg. turnaround', icon: '⚡' },
              ].map((m, i) => (
                <motion.div key={i} variants={fadeInUp} className="glass-panel p-6 rounded-2xl text-center hover:-translate-y-1 transition-transform duration-300">
                  <div className="text-3xl mb-2">{m.icon}</div>
                  <div className="text-3xl font-display font-bold text-primary mb-1">
                    <AnimatedCounter target={m.num} suffix={m.suffix} />
                  </div>
                  <p className="text-muted text-xs">{m.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          HOW WE WORK
      ═══════════════════════════════════════════════════ */}
      <section className="py-32 bg-surface border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">How We Work</h2>
            <p className="text-muted text-lg max-w-2xl mx-auto">A streamlined process designed for speed and quality.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary/20 to-transparent -translate-y-1/2 z-0" />
            {[
              { step: '01', title: 'Discovery',  desc: 'We dive deep into your goals, audience, and market.' },
              { step: '02', title: 'Design',     desc: 'Crafting pixel-perfect interfaces and user experiences.' },
              { step: '03', title: 'Build',      desc: 'Developing robust, scalable solutions with modern tech.' },
              { step: '04', title: 'Launch',     desc: 'Testing, optimizing, and deploying to the world.' },
            ].map((item, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="relative z-10 glass-panel p-8 rounded-2xl text-center hover:-translate-y-2 transition-transform duration-300 group">
                <div className="w-16 h-16 mx-auto bg-background border border-primary/30 rounded-full flex items-center justify-center text-2xl font-display font-bold text-primary mb-6 group-hover:border-primary group-hover:shadow-[0_0_20px_rgba(0,255,255,0.2)] transition-all">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          WHY CLIENTS SWITCH TO US
      ═══════════════════════════════════════════════════ */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
            <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-sm font-medium text-primary">The Switch</div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Why clients leave other agencies <span className="text-gradient">for us</span></h2>
            <p className="text-muted text-lg max-w-2xl mx-auto">Sound familiar? These are the most common frustrations clients bring to us.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { pain: 'Slow websites killing conversions',       fix: 'Sub-second load times, optimised for performance',       icon: '🐌→⚡' },
              { pain: 'Generic templates that look like everyone', fix: 'Bespoke, brand-first design that stands out',           icon: '📋→🎨' },
              { pain: 'Agencies that ghost after 1 revision',   fix: 'Dedicated communication, always available',               icon: '👻→🤝' },
              { pain: 'No results after expensive redesigns',   fix: 'Conversion-led design with measurable KPIs',             icon: '📉→📈' },
              { pain: 'Projects taking months to deliver',      fix: 'Most projects shipped in 2–4 weeks',                     icon: '🗓️→🚀' },
              { pain: 'Designs that don\'t work on mobile',     fix: 'Mobile-first approach on every single project',          icon: '🖥️→📱' },
            ].map((row, i) => (
              <motion.div key={i} variants={fadeInUp} className="glass-panel p-6 rounded-2xl flex gap-4 items-center hover:-translate-y-1 transition-transform duration-300 group">
                <div className="w-14 h-14 flex-shrink-0 text-2xl flex items-center justify-center bg-background rounded-xl border border-white/5 group-hover:border-primary/30 transition-colors">
                  {row.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-red-400 text-sm line-through opacity-70 mb-1">{row.pain}</p>
                  <p className="text-gray-200 text-sm font-medium">{row.fix}</p>
                </div>
                <CheckIcon size={18} className="text-primary flex-shrink-0" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          WHY US
      ═══════════════════════════════════════════════════ */}
      <section className="py-32 bg-surface border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInLeft}>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Why Vector Core?</h2>
              <p className="text-muted text-lg mb-8 leading-relaxed">We're not just another agency. We act as an extension of your team, bringing top-tier talent and cutting-edge workflows to every project.</p>
              <ul className="space-y-4">
                {[
                  'Direct access to senior designers and developers',
                  'Transparent pricing with no hidden fees',
                  'Lightning-fast communication via Slack/Discord',
                  'Unlimited revisions on design phases',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300">
                    <CheckCircle2Icon className="text-primary flex-shrink-0" size={20} />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: ZapIcon,    title: 'Fast Delivery',  desc: 'Days, not months.' },
                { icon: AwardIcon,  title: 'Premium Quality', desc: 'Top 1% talent.' },
                { icon: UsersIcon,  title: 'Scalable Team',  desc: 'Grow as needed.' },
                { icon: CpuIcon,    title: 'AI Workflows',   desc: 'Maximum efficiency.' },
              ].map((feature, i) => (
                <motion.div key={i} variants={fadeInUp} className="glass-panel p-6 rounded-2xl bg-background/50 hover:-translate-y-1 transition-transform duration-300 group">
                  <feature.icon className="text-primary mb-4 group-hover:scale-110 transition-transform" size={28} />
                  <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                  <p className="text-muted text-sm">{feature.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          ENGAGEMENT MODELS
      ═══════════════════════════════════════════════════ */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
            <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-sm font-medium text-primary">How We Work Together</div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Pick your engagement model</h2>
            <p className="text-muted text-lg max-w-2xl mx-auto">Every team is different. We flex to fit your workflow.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '📦',
                title: 'Project-Based',
                tag: 'One-time',
                desc: 'A defined scope, timeline, and price. Perfect for launching a new product, brand, or campaign.',
                ideal: 'Best for: Startups, launches, one-time redesigns',
                features: ['Fixed scope & price', 'Clear milestones', '2–6 week delivery', 'Full handoff'],
                color: 'border-blue-500/30',
                glow: 'hover:shadow-[0_8px_30px_rgba(59,130,246,0.12)]',
              },
              {
                icon: '🔄',
                title: 'Monthly Retainer',
                tag: 'Ongoing — Most Popular',
                desc: 'Dedicated design and dev hours every month. Your on-call creative team, always ready.',
                ideal: 'Best for: Growing companies needing continuous work',
                features: ['Priority turnaround', 'Rollover hours', 'Dedicated Slack channel', 'Monthly strategy call'],
                color: 'border-primary/50',
                glow: 'hover:shadow-[0_8px_30px_rgba(0,255,255,0.15)]',
                highlight: true,
              },
              {
                icon: '👥',
                title: 'Dedicated Team',
                tag: 'Enterprise',
                desc: 'A full embedded team working exclusively on your product — designers, developers, and a PM.',
                ideal: 'Best for: Scale-ups and enterprises',
                features: ['Full-time team embed', 'Agile sprints', 'Daily standups', 'Custom SLA'],
                color: 'border-violet-500/30',
                glow: 'hover:shadow-[0_8px_30px_rgba(139,92,246,0.12)]',
              },
            ].map((model, i) => (
              <motion.div key={i} variants={fadeInUp} className={`glass-panel p-8 rounded-2xl border ${model.color} ${model.glow} transition-all duration-300 hover:-translate-y-2 relative`}>
                {model.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-background text-xs font-bold px-4 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <div className="text-4xl mb-5">{model.icon}</div>
                <div className="inline-block mb-3 text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">{model.tag}</div>
                <h3 className="text-2xl font-bold mb-3">{model.title}</h3>
                <p className="text-muted text-sm leading-relaxed mb-4">{model.desc}</p>
                <p className="text-xs text-primary/70 mb-5 italic">{model.ideal}</p>
                <ul className="space-y-2 mb-8">
                  {model.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-gray-300">
                      <CheckIcon size={14} className="text-primary flex-shrink-0" />{f}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="block text-center border border-primary/40 hover:bg-primary hover:text-background hover:border-primary text-white py-3 rounded-xl text-sm font-bold transition-all">
                  Get Started
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          MEET THE TEAM
      ═══════════════════════════════════════════════════ */}
      <TeamSlider />

      {/* ═══════════════════════════════════════════════════
          TESTIMONIALS
      ═══════════════════════════════════════════════════ */}
      <section className="py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-16">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-4xl md:text-5xl font-bold text-center">
            What Our Clients Say
          </motion.h2>
        </div>
        <div className="relative flex flex-col gap-6">
          <div className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
          {[
            {
              row: [
                { quote: 'Vector Core completely transformed our product. The new UI increased our user retention by 45% in just two months.', name: 'Sarah Jenkins', role: 'CPO @ TechFlow' },
                { quote: 'The fastest and most reliable agency we have ever worked with. Their AI-driven approach saved us thousands of hours.', name: 'Marcus Chen', role: 'Founder @ Nexus AI' },
                { quote: 'They delivered our entire platform redesign in 3 weeks. The quality was better than agencies that took 3 months.', name: 'David Park', role: 'CTO @ Streamline' },
                { quote: 'Working with Vector Core felt like having an in-house design team. Communication was seamless and the results speak for themselves.', name: 'Amara Osei', role: 'Head of Product @ Bloom' },
              ],
              dir: 'animate-marquee-right',
            },
            {
              row: [
                { quote: 'Our rebrand and new website helped us close our Series A. The team attention to detail is unmatched.', name: 'Elena Rodriguez', role: 'CEO @ Orbit' },
                { quote: 'The motion design work they did for our product launch was incredible. Our engagement metrics doubled overnight.', name: 'James Liu', role: 'VP Design @ Catalyst' },
                { quote: 'From concept to launch in under two weeks. Vector Core is the only agency that actually delivers on their speed promise.', name: 'Priya Sharma', role: 'Founder @ Zenith' },
                { quote: 'Their AI-powered workflow meant we got more iterations, faster feedback, and a final product that exceeded expectations.', name: 'Alex Thompson', role: 'CMO @ Radiant' },
              ],
              dir: 'animate-marquee-left',
            },
          ].map((group, gi) => (
            <div key={gi} className={`flex w-[200%] ${group.dir}`}>
              {[...group.row, ...group.row].map((t, i) => (
                <div key={i} className="w-[350px] flex-shrink-0 glass-panel p-8 rounded-2xl mx-3 flex flex-col justify-between">
                  <div className="mb-8">
                    <div className="flex gap-1 text-primary mb-4">
                      {[1,2,3,4,5].map(s => <SparklesIcon key={s} size={16} fill="currentColor" />)}
                    </div>
                    <p className="text-sm leading-relaxed text-gray-300">"{t.quote}"</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-sm">{t.name}</h4>
                      <p className="text-xs text-muted">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          INSIGHTS / BLOG PREVIEW
      ═══════════════════════════════════════════════════ */}
      <section className="py-32 bg-surface border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
            <div>
              <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-sm font-medium text-primary">Knowledge Hub</div>
              <h2 className="text-4xl md:text-5xl font-bold">Insights & Strategy</h2>
            </div>
            <Link to="/insights" className="flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all text-sm">
              View all articles <ArrowRightIcon size={16} />
            </Link>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                slug: '/insights/ux-conversion',
                tag: 'Conversion',
                icon: TrendingUpIcon,
                title: '7 UX Changes That Will Double Your Conversion Rate',
                desc: 'The small design decisions most teams overlook — and the outsized impact they have on revenue.',
                read: '5 min read',
                color: 'from-blue-600 to-cyan-400',
                img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
              },
              {
                slug: '/insights/ux-mistakes',
                tag: 'UX Strategy',
                icon: AlertCircleIcon,
                title: 'The 5 Most Expensive UX Mistakes Startups Make',
                desc: 'Patterns we see again and again when auditing failing products — and exactly how to fix each one.',
                read: '7 min read',
                color: 'from-violet-600 to-purple-400',
                img: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80',
              },
              {
                slug: '/insights/design-that-sells',
                tag: 'Growth',
                icon: LightbulbIcon,
                title: 'How to Design a Website That Sells While You Sleep',
                desc: 'A conversion-first framework for building digital products that generate leads 24/7.',
                read: '6 min read',
                color: 'from-emerald-500 to-teal-400',
                img: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=600&q=80',
              },
            ].map((post, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <Link to={post.slug} className="block glass-panel rounded-2xl overflow-hidden group hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,255,255,0.08)] hover:border-primary/30">
                  <div className="h-48 relative overflow-hidden">
                    <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
                    <div className="absolute top-4 left-4">
                      <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-white border border-white/20">{post.tag}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold mb-3 group-hover:text-primary transition-colors leading-snug">{post.title}</h3>
                    <p className="text-muted text-sm leading-relaxed mb-4">{post.desc}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted">{post.read}</span>
                      <span className="text-primary text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">Read article <ArrowRightIcon size={14} /></span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          MID-PAGE CTA #2
      ═══════════════════════════════════════════════════ */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="relative overflow-hidden glass-panel p-10 md:p-16 rounded-3xl border border-primary/20 text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-cyan-400/5 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-[80px] pointer-events-none" />
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">Stop leaving conversions on the table</h3>
              <p className="text-muted text-lg mb-8 max-w-xl mx-auto">Every day with a poor digital experience is revenue lost. Let's fix that — starting today.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact" className="bg-primary hover:bg-accent text-background font-bold px-8 py-4 rounded-full transition-all glow-cyan flex items-center justify-center gap-2 hover:-translate-y-1">
                  Book a Free Audit <ArrowRightIcon size={18} />
                </Link>
                <Link to="/pricing" className="border border-white/10 hover:border-primary/40 text-white px-8 py-4 rounded-full transition-all flex items-center justify-center gap-2 hover:bg-white/5">
                  View Pricing
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          FAQ
      ═══════════════════════════════════════════════════ */}
      <section className="py-32 bg-surface border-y border-white/5">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="space-y-4">
            {[
              { q: 'How long does a typical project take?',    a: 'Most projects are completed within 2-4 weeks depending on the scope. Smaller tasks can be done in days, while complex platforms may take 6-8 weeks.' },
              { q: 'What is your design process?',            a: 'We follow a 4-step process: Discovery, Design, Build, Launch. You are involved at every step with regular updates and feedback sessions.' },
              { q: 'Do you offer ongoing support?',           a: 'Yes, we offer monthly retainer packages for continuous design, development, and maintenance after the initial launch.' },
              { q: 'What technologies do you use?',           a: 'We work with modern stacks including React, Next.js, Tailwind CSS, Framer Motion, Node.js, and various headless CMS options.' },
              { q: 'How do I get started?',                   a: 'Simply book a free discovery call using the button below. We will discuss your goals, timeline, and see if we are a good fit.' },
            ].map((faq, i) => <FAQItem key={i} faq={faq} />)}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          FINAL CTA
      ═══════════════════════════════════════════════════ */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.15, 0.08] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary rounded-full blur-[120px]" />
        </div>
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-5xl md:text-7xl font-bold mb-8">
            Let's build something <span className="text-gradient">great</span>
          </motion.h2>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Ready to take your digital presence to the next level? Book a free discovery call today.
          </motion.p>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-primary hover:bg-accent text-background font-bold px-10 py-5 rounded-full text-xl transition-all glow-cyan hover:-translate-y-1">
              Book a Call <ArrowRightIcon size={24} />
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  );
}

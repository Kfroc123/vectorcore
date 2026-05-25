import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, ClockIcon, TrendingUpIcon, AlertCircleIcon, LightbulbIcon } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } };
const stagger = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.12 } } };

const IMG = {
  post1: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
  post2: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80',
  post3: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=800&q=80',
};

const posts = [
  { slug:'/insights/ux-conversion',   tag:'Conversion', tagColor:'text-primary bg-primary/10 border-primary/20',     icon:TrendingUpIcon,  img:IMG.post1, title:'7 UX Changes That Will Double Your Conversion Rate',      desc:'The small design decisions most teams overlook — and the outsized impact they have on revenue. Tested across 50+ projects.',         read:'5 min read', featured:true },
  { slug:'/insights/ux-mistakes',     tag:'UX Strategy', tagColor:'text-red-400 bg-red-500/10 border-red-500/20',    icon:AlertCircleIcon, img:IMG.post2, title:'The 5 Most Expensive UX Mistakes Startups Make',          desc:'Patterns we see in nearly every failing product we audit — and exactly how to fix each one. Found in 94% of products we review.',  read:'7 min read', featured:false },
  { slug:'/insights/design-that-sells', tag:'Growth',   tagColor:'text-emerald-400 bg-emerald-500/10 border-emerald-500/20', icon:LightbulbIcon, img:IMG.post3, title:'How to Design a Website That Sells While You Sleep', desc:'A conversion-first framework for building digital products that generate leads and sales 24/7 without you having to be present.',  read:'6 min read', featured:false },
];

export function Insights() {
  return (
    <div className="pt-32 pb-20 min-h-screen">
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          <motion.div variants={fadeUp} className="inline-block mb-6 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-sm font-medium text-primary">Knowledge Hub</motion.div>
          <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl font-bold mb-6 leading-tight">Insights & <span className="text-gradient">Strategy</span></motion.h1>
          <motion.p variants={fadeUp} className="text-xl text-muted max-w-2xl">Frameworks, tactics, and proven thinking we use with every client — shared openly so you can start improving today.</motion.p>
        </motion.div>
      </section>

      {/* Featured */}
      <section className="max-w-7xl mx-auto px-6 mb-10">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          <Link to={posts[0].slug} className="group block glass-panel rounded-3xl overflow-hidden hover:border-primary/30 transition-all duration-300 hover:shadow-[0_8px_40px_rgba(0,255,255,0.08)] hover:-translate-y-1">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="h-72 lg:h-auto relative overflow-hidden">
                <img src={posts[0].img} alt={posts[0].title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"/>
                <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent"/>
                <div className="absolute top-6 left-6">
                  <span className="bg-white/20 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full border border-white/20">⭐ Featured</span>
                </div>
              </div>
              <div className="p-10 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full border ${posts[0].tagColor}`}>{posts[0].tag}</span>
                  <span className="text-muted text-xs flex items-center gap-1"><ClockIcon size={12}/>{posts[0].read}</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold mb-4 group-hover:text-primary transition-colors leading-snug">{posts[0].title}</h2>
                <p className="text-muted leading-relaxed mb-6">{posts[0].desc}</p>
                <span className="inline-flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">Read article <ArrowRightIcon size={16}/></span>
              </div>
            </div>
          </Link>
        </motion.div>
      </section>

      {/* Other posts */}
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.slice(1).map((post, i) => (
            <motion.div key={i} variants={fadeUp}>
              <Link to={post.slug} className="group block glass-panel rounded-2xl overflow-hidden hover:border-primary/30 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,255,255,0.08)] hover:-translate-y-2">
                <div className="h-52 relative overflow-hidden">
                  <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"/>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"/>
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`text-xs font-bold px-3 py-1 rounded-full border ${post.tagColor}`}>{post.tag}</span>
                    <span className="text-muted text-xs flex items-center gap-1"><ClockIcon size={12}/>{post.read}</span>
                  </div>
                  <h2 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors leading-snug">{post.title}</h2>
                  <p className="text-muted text-sm leading-relaxed mb-5">{post.desc}</p>
                  <span className="inline-flex items-center gap-2 text-primary text-sm font-medium group-hover:gap-3 transition-all">Read article <ArrowRightIcon size={14}/></span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Newsletter */}
      <section className="max-w-3xl mx-auto px-6">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="glass-panel p-10 rounded-3xl text-center border border-primary/20">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-2xl mx-auto mb-6">📬</div>
          <h3 className="text-2xl font-bold mb-3">Get new insights to your inbox</h3>
          <p className="text-muted mb-8">Strategy, frameworks, and UX thinking — weekly. No spam, unsubscribe anytime.</p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={e => e.preventDefault()}>
            <input type="email" placeholder="your@email.com" className="flex-1 bg-background border border-white/10 focus:border-primary text-white px-4 py-3 rounded-xl text-sm outline-none transition-colors"/>
            <button type="submit" className="bg-primary hover:bg-accent text-background font-bold px-6 py-3 rounded-xl transition-all glow-cyan flex-shrink-0">Subscribe</button>
          </form>
        </motion.div>
      </section>
    </div>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  CpuIcon, BotIcon, ZapIcon, DatabaseIcon, ShieldIcon,
  CheckIcon, ArrowRightIcon, BrainCircuitIcon, WorkflowIcon, StarIcon
} from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};
const stagger = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };

const niches = [
  { icon: BotIcon, title: 'Custom AI Chatbots', desc: 'Intelligent chatbots trained on your business data — for customer support, lead qualification, or internal ops.', color: 'from-indigo-500 to-blue-400' },
  { icon: ZapIcon, title: 'Workflow Automation', desc: 'Automate repetitive tasks across your tools — CRMs, emails, spreadsheets, Slack — with AI-powered pipelines.', color: 'from-emerald-500 to-teal-400' },
  { icon: DatabaseIcon, title: 'RAG & Knowledge Bases', desc: 'Give AI access to your documents, PDFs, and databases with Retrieval Augmented Generation (RAG) systems.', color: 'from-purple-500 to-violet-400' },
  { icon: BrainCircuitIcon, title: 'LLM Feature Integration', desc: 'Embed GPT-4, Claude, or Gemini directly into your SaaS product — writing, summarisation, classification, and more.', color: 'from-pink-500 to-rose-400' },
  { icon: WorkflowIcon, title: 'AI-Powered Internal Tools', desc: 'Custom dashboards and tools that use AI to surface insights, automate reporting, and speed up decisions.', color: 'from-amber-500 to-yellow-400' },
  { icon: ShieldIcon, title: 'AI Strategy & Consulting', desc: 'Not sure where to start? We audit your workflow, identify AI opportunities, and build a practical roadmap.', color: 'from-blue-500 to-cyan-400' },
];

const portfolio = [
  { name: 'Nexus AI Support Bot', tag: 'Custom Chatbot', result: '-65% Support Tickets', color: 'from-indigo-600 to-blue-400', desc: 'GPT-4 chatbot trained on 500+ support docs, resolving 65% of tickets automatically.' },
  { name: 'TechFlow Automation Suite', tag: 'Workflow Automation', result: '200hrs/month Saved', color: 'from-emerald-500 to-teal-400', desc: 'End-to-end automation of lead scoring, email nurture, and reporting.' },
  { name: 'LegalAI Document Review', tag: 'RAG System', result: '10× Faster Review', color: 'from-purple-600 to-violet-400', desc: 'AI that reads and summarises contracts in seconds vs. hours of manual review.' },
  { name: 'Pulse AI Writing Feature', tag: 'LLM Integration', result: '+40% Retention', desc: 'In-app AI writing assistant that increased daily active usage by 40%.', color: 'from-pink-500 to-rose-400' },
];

const includes = [
  'Technical discovery & AI readiness audit',
  'OpenAI / Anthropic / Google API integration',
  'Custom fine-tuning or RAG pipeline',
  'Secure data handling & privacy compliance',
  'Admin dashboard for AI management',
  'Usage monitoring & cost controls',
  'Full documentation & team training',
  'Ongoing maintenance & model updates',
];

export function AISolutions() {
  return (
    <div className="pt-32 pb-20 overflow-hidden">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 mb-24 text-center">
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-sm font-medium text-indigo-400">
            <CpuIcon size={16} /> AI Solutions
          </motion.div>
          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            AI that works <span className="text-gradient">for you</span>
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-xl text-muted max-w-2xl mx-auto mb-10">
            We integrate cutting-edge AI into your products and workflows — chatbots, automation, LLM features — so your team can focus on what only humans can do.
          </motion.p>
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-primary hover:bg-accent text-background font-bold px-8 py-4 rounded-full font-medium transition-all glow-cyan flex items-center gap-2 justify-center">
              Explore AI Solutions <ArrowRightIcon size={18} />
            </Link>
            <a href="#portfolio" className="border border-white/10 bg-white/5 hover:bg-white/10 text-white px-8 py-4 rounded-full font-medium transition-all flex items-center gap-2 justify-center">
              See Case Studies
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* Niches */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">AI Capabilities</h2>
          <p className="text-muted text-lg">Real AI implementations — not hype, actual solutions.</p>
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
            <h2 className="text-4xl font-bold mb-4">AI Case Studies</h2>
            <p className="text-muted text-lg">Measurable outcomes from real AI implementations.</p>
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
            <StarIcon className="text-indigo-400 mb-6" size={32} />
            <blockquote className="text-xl leading-relaxed text-gray-200 mb-8">
              "Their AI chatbot replaced 65% of our support volume on day one. We saved more in 3 months than the entire project cost."
            </blockquote>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-blue-400" />
              <div>
                <div className="font-bold">Marcus Chen</div>
                <div className="text-muted text-sm">Founder @ Nexus AI</div>
              </div>
            </div>
            <Link to="/contact" className="mt-8 w-full bg-primary hover:bg-accent text-background font-bold py-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2">
              Explore AI Solutions <ArrowRightIcon size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 text-center glass-panel p-12 rounded-3xl">
        <h2 className="text-3xl font-bold mb-4">AI isn't the future — it's right now</h2>
        <p className="text-muted mb-8">Your competitors are already using AI. Let's make sure you're ahead of them.</p>
        <Link to="/contact" className="inline-flex items-center gap-2 bg-primary hover:bg-accent text-background font-bold px-8 py-4 rounded-full text-lg font-medium transition-all">
          Book an AI Strategy Call <ArrowRightIcon size={20} />
        </Link>
      </section>
    </div>
  );
}

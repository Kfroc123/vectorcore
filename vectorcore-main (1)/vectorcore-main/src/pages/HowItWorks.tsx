import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  MessageSquareIcon,
  PenToolIcon,
  RefreshCwIcon,
  RocketIcon,
  ArrowRightIcon } from
'lucide-react';
const steps = [
{
  num: '01',
  title: 'Tell us your goal',
  icon: MessageSquareIcon,
  description:
  'We start with a deep dive into your business. You tell us what you want to achieve, who your target audience is, and what success looks like. We listen, ask the right questions, and formulate a strategy.',
  color: 'text-blue-400'
},
{
  num: '02',
  title: 'We design & build',
  icon: PenToolIcon,
  description:
  'Our team gets to work. We create wireframes, design high-fidelity interfaces, and write clean, scalable code. You get regular updates and full transparency into our process.',
  color: 'text-purple-400'
},
{
  num: '03',
  title: 'You review & iterate',
  icon: RefreshCwIcon,
  description:
  'We present the work and gather your feedback. We offer unlimited revisions during the design phase to ensure the final product perfectly aligns with your vision and goals.',
  color: 'text-pink-400'
},
{
  num: '04',
  title: 'We deliver & scale',
  icon: RocketIcon,
  description:
  "After rigorous testing, we launch your project. But we don't stop there. We monitor performance, provide training if needed, and stand ready to help you scale as your business grows.",
  color: 'text-emerald-400'
}];

export function HowItWorks() {
  return (
    <div className="pt-32 pb-20">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-6 mb-24 text-center">
        <motion.h1
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          className="text-5xl md:text-7xl font-bold mb-6">
          
          How It <span className="text-gradient">Works</span>
        </motion.h1>
        <motion.p
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.1
          }}
          className="text-xl text-muted max-w-2xl mx-auto">
          
          A transparent, collaborative process designed to deliver exceptional
          results without the typical agency headaches.
        </motion.p>
      </section>

      {/* Timeline */}
      <section className="max-w-4xl mx-auto px-6 relative">
        {/* Vertical Line */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2" />

        <div className="space-y-24">
          {steps.map((step, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={step.num}
                initial={{
                  opacity: 0,
                  y: 40
                }}
                whileInView={{
                  opacity: 1,
                  y: 0
                }}
                viewport={{
                  once: true,
                  margin: '-100px'
                }}
                className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-16 ${isEven ? '' : 'md:flex-row-reverse'}`}>
                
                {/* Center Node */}
                <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-surface border-4 border-background items-center justify-center z-10">
                  <div
                    className={`w-4 h-4 rounded-full bg-current ${step.color}`} />
                  
                </div>

                {/* Content */}
                <div
                  className={`w-full md:w-1/2 ${isEven ? 'md:text-right' : 'md:text-left'}`}>
                  
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-surface border border-white/10 mb-6 ${step.color}`}>
                    
                    <step.icon size={32} />
                  </div>
                  <div
                    className={`text-6xl font-display font-bold text-white/5 mb-4 ${isEven ? 'md:mr-[-1rem]' : 'md:ml-[-1rem]'}`}>
                    
                    {step.num}
                  </div>
                  <h2 className="text-3xl font-bold mb-4">{step.title}</h2>
                  <p className="text-muted text-lg leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Empty space for the other side */}
                <div className="hidden md:block w-1/2" />
              </motion.div>);

          })}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-6 mt-32 text-center">
        <div className="glass-panel p-12 rounded-3xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to start the process?
            </h2>
            <p className="text-muted text-lg mb-8 max-w-xl mx-auto">
              Skip the endless back-and-forth. Book a call today and let's map
              out your project timeline.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-primary hover:bg-accent text-background font-bold px-8 py-4 rounded-full text-lg font-medium transition-all hover:scale-105">
              
              Book Your Discovery Call <ArrowRightIcon size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>);

}
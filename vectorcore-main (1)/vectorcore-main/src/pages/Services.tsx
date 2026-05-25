import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  PenToolIcon,
  VideoIcon,
  CodeIcon,
  SparklesIcon,
  CpuIcon,
  CheckIcon,
  ArrowRightIcon } from
'lucide-react';
const services = [
{
  id: 'ui-ux',
  title: 'UI/UX Design',
  icon: PenToolIcon,
  description:
  'We design intuitive, beautiful, and conversion-focused interfaces that your users will love. From wireframes to high-fidelity prototypes, we ensure every interaction is meaningful.',
  includes: [
  'User Research & Personas',
  'Wireframing & Prototyping',
  'High-Fidelity UI Design',
  'Design Systems',
  'Usability Testing'],

  color: 'from-blue-500 to-cyan-400'
},
{
  id: 'web-dev',
  title: 'Web Development',
  icon: CodeIcon,
  description:
  'Lightning-fast, responsive websites and web applications built with modern technologies. We focus on performance, scalability, and SEO to help you rank higher and convert better.',
  includes: [
  'Custom React/Next.js Apps',
  'Marketing Landing Pages',
  'E-commerce Solutions',
  'CMS Integration',
  'Performance Optimization'],

  color: 'from-purple-500 to-pink-400'
},
{
  id: 'motion',
  title: 'Motion Graphics',
  icon: VideoIcon,
  description:
  "Bring your brand to life with engaging animations. Whether it's a product explainer, UI micro-interactions, or social media ads, motion helps tell your story effectively.",
  includes: [
  'Product Explainer Videos',
  'UI/UX Micro-interactions',
  'Lottie Animations',
  'Social Media Video Ads',
  'Logo Animation'],

  color: 'from-emerald-500 to-teal-400'
},
{
  id: 'branding',
  title: 'Branding & Identity',
  icon: SparklesIcon,
  description:
  'Stand out in a crowded market with a memorable brand identity. We craft cohesive visual systems that communicate your values and resonate with your target audience.',
  includes: [
  'Logo Design',
  'Brand Guidelines',
  'Typography & Color Systems',
  'Marketing Collateral',
  'Social Media Templates'],

  color: 'from-orange-500 to-yellow-400'
},
{
  id: 'ai',
  title: 'AI Solutions',
  icon: CpuIcon,
  description:
  'Leverage the power of Artificial Intelligence to automate workflows, enhance user experiences, and stay ahead of the competition. We integrate cutting-edge AI into your products.',
  includes: [
  'Custom Chatbots',
  'OpenAI API Integration',
  'Workflow Automation',
  'AI-Powered Features',
  'Internal Tooling'],

  color: 'from-indigo-500 to-blue-400'
}];

export function Services() {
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
          
          Our <span className="text-gradient">Services</span>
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
          
          Comprehensive digital solutions designed to elevate your brand and
          drive measurable results.
        </motion.p>
      </section>

      {/* Services List */}
      <section className="max-w-7xl mx-auto px-6 space-y-32">
        {services.map((service, index) => {
          const isEven = index % 2 === 0;
          return (
            <motion.div
              key={service.id}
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
              transition={{
                duration: 0.6
              }}
              className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-24 items-center`}>
              
              {/* Visual Side */}
              <div className="w-full lg:w-1/2">
                <div
                  className={`aspect-square rounded-3xl bg-gradient-to-br ${service.color} p-1 relative overflow-hidden group`}>
                  
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="absolute inset-1 bg-surface rounded-[23px] flex items-center justify-center relative overflow-hidden">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-10 group-hover:opacity-20 transition-opacity duration-500`} />
                    
                    <service.icon
                      size={120}
                      className="text-white/80 group-hover:scale-110 transition-transform duration-500" />
                    
                  </div>
                </div>
              </div>

              {/* Text Side */}
              <div className="w-full lg:w-1/2">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-6">
                  <service.icon size={24} />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  {service.title}
                </h2>
                <p className="text-lg text-muted mb-8 leading-relaxed">
                  {service.description}
                </p>

                <div className="mb-10">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
                    What's Included
                  </h3>
                  <ul className="space-y-3">
                    {service.includes.map((item, i) =>
                    <li
                      key={i}
                      className="flex items-center gap-3 text-gray-300">
                      
                        <CheckIcon
                        size={18}
                        className="text-primary flex-shrink-0" />
                      
                        {item}
                      </li>
                    )}
                  </ul>
                </div>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white px-6 py-3 rounded-full font-medium transition-all">
                  
                  Start a Project <ArrowRightIcon size={18} />
                </Link>
              </div>
            </motion.div>);

        })}
      </section>

      {/* Bottom CTA */}
      <section className="max-w-4xl mx-auto px-6 mt-32 text-center glass-panel p-12 rounded-3xl">
        <h2 className="text-3xl font-bold mb-4">Not sure what you need?</h2>
        <p className="text-muted mb-8">
          Let's hop on a quick call to discuss your goals and figure out the
          best path forward.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 bg-primary hover:bg-accent text-background font-bold px-8 py-4 rounded-full text-lg font-medium transition-all">
          
          Book a Free Consultation
        </Link>
      </section>
    </div>);

}
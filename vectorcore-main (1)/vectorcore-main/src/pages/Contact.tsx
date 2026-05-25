import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MailIcon,
  ClockIcon,
  MapPinIcon,
  SendIcon,
  CheckCircle2Icon } from
'lucide-react';
import { sendContactMessage } from '../lib/contactApi';

export function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    projectType: '',
    budget: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await sendContactMessage(formState);
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({
        name: '',
        email: '',
        projectType: '',
        budget: '',
        message: ''
      });
      // Reset success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error) {
      setIsSubmitting(false);
      alert(error instanceof Error ? error.message : 'Message failed to send.');
    }
  };
  const handleChange = (
  e: React.ChangeEvent<
    HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>

  {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Side: Info */}
          <motion.div
            initial={{
              opacity: 0,
              x: -20
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            className="lg:pr-12">
            
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Let's start a <span className="text-gradient">conversation</span>
            </h1>
            <p className="text-xl text-muted mb-12 leading-relaxed">
              Fill out the form and we'll get back to you within 24 hours. We
              can't wait to hear about your project.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-surface border border-white/10 flex items-center justify-center text-primary flex-shrink-0">
                  <MailIcon size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1">Email Us</h3>
                  <p className="text-muted">vectorcoree@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-surface border border-white/10 flex items-center justify-center text-primary flex-shrink-0">
                  <ClockIcon size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1">Response Time</h3>
                  <p className="text-muted">Usually within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-surface border border-white/10 flex items-center justify-center text-primary flex-shrink-0">
                  <MapPinIcon size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1">Location</h3>
                  <p className="text-muted">Remote worldwide. Based in Nigeria.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Form */}
          <motion.div
            initial={{
              opacity: 0,
              x: 20
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            className="glass-panel p-8 md:p-10 rounded-3xl relative overflow-hidden">
            
            {isSuccess ?
            <div className="absolute inset-0 bg-surface flex flex-col items-center justify-center text-center p-8 z-10">
                <motion.div
                initial={{
                  scale: 0
                }}
                animate={{
                  scale: 1
                }}
                className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-6">
                
                  <CheckCircle2Icon size={40} />
                </motion.div>
                <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                <p className="text-muted">
                  Thanks for reaching out. We'll be in touch shortly.
                </p>
                <button
                onClick={() => setIsSuccess(false)}
                className="mt-8 text-primary hover:text-white transition-colors">
                
                  Send another message
                </button>
              </div> :
            null}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="text-sm font-medium text-gray-300">
                    
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                    placeholder="John Doe" />
                  
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="text-sm font-medium text-gray-300">
                    
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                    placeholder="john@company.com" />
                  
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="projectType"
                    className="text-sm font-medium text-gray-300">
                    
                    Project Type *
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    required
                    value={formState.projectType}
                    onChange={handleChange}
                    className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors appearance-none">
                    
                    <option value="" disabled>
                      Select an option
                    </option>
                    <option value="ui-ux">UI/UX Design</option>
                    <option value="web-dev">Web Development</option>
                    <option value="motion">Motion Graphics</option>
                    <option value="branding">Branding</option>
                    <option value="ai">AI Solutions</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="budget"
                    className="text-sm font-medium text-gray-300">
                    
                    Budget Range
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formState.budget}
                    onChange={handleChange}
                    className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors appearance-none">
                    
                    <option value="" disabled>
                      Select a range
                    </option>
                    <option value="100-300">$100 - $300 (Starter)</option>
                    <option value="300-800">$300 - $800 (Growth)</option>
                    <option value="800-2000">$800 - $2,000</option>
                    <option value="2000+">$2,000+</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="message"
                  className="text-sm font-medium text-gray-300">
                  
                  Project Details *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  minLength={3}
                  rows={5}
                  value={formState.message}
                  onChange={handleChange}
                  className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors resize-none"
                  placeholder="Tell us about your goals, timeline, and any specific requirements...">
                </textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary hover:bg-accent text-background font-bold py-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2 disabled:opacity-70">
                
                {isSubmitting ?
                <span className="flex items-center gap-2">
                    <motion.div
                    animate={{
                      rotate: 360
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 1,
                      ease: 'linear'
                    }}
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
                  
                    Sending...
                  </span> :

                <span className="flex items-center gap-2">
                    Send Message <SendIcon size={18} />
                  </span>
                }
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>);

}

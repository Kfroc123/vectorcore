import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { ChatWidget } from './components/ChatWidget';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { Work } from './pages/Work';
import { HowItWorks } from './pages/HowItWorks';
import { Pricing } from './pages/Pricing';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { WebDesign } from './pages/services/WebDesign';
import { GraphicDesign } from './pages/services/GraphicDesign';
import { UIUXDesign } from './pages/services/UIUXDesign';
import { MotionGraphics } from './pages/services/MotionGraphics';
import { Branding } from './pages/services/Branding';
import { AISolutions } from './pages/services/AISolutions';
import { Insights } from './pages/insights/Insights';
import { UXConversion } from './pages/insights/UXConversion';
import { UXMistakes } from './pages/insights/UXMistakes';
import { DesignThatSells } from './pages/insights/DesignThatSells';

export function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-background text-white font-sans selection:bg-primary/20">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/web-design" element={<WebDesign />} />
            <Route path="/services/graphic-design" element={<GraphicDesign />} />
            <Route path="/services/ui-ux" element={<UIUXDesign />} />
            <Route path="/services/motion" element={<MotionGraphics />} />
            <Route path="/services/branding" element={<Branding />} />
            <Route path="/services/ai" element={<AISolutions />} />
            <Route path="/work" element={<Work />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/insights/ux-conversion" element={<UXConversion />} />
            <Route path="/insights/ux-mistakes" element={<UXMistakes />} />
            <Route path="/insights/design-that-sells" element={<DesignThatSells />} />
          </Routes>
        </main>
        <Footer />
        <ChatWidget />
      </div>
    </Router>
  );
}

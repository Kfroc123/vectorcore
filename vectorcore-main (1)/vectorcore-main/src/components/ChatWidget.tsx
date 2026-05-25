import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageSquareIcon,
  XIcon,
  SendIcon,
  BotIcon,
  UserIcon } from
'lucide-react';
import { useNavigate } from 'react-router-dom';
type Message = {
  id: string;
  text: string;
  sender: 'bot' | 'user';
  isTyping?: boolean;
};
const FAQ_RESPONSES: Record<string, string> = {
  services:
  'We offer UI/UX Design, Web Development, Motion Graphics, Branding, and AI Solutions. Check out our Services page for more details!',
  pricing:
  'Our pricing starts at $100 for small tasks, with full design packages between $300-$800. We also offer custom enterprise pricing.',
  timeline:
  'Most standard projects take 2-4 weeks from discovery to launch. Smaller tasks can be completed in just a few days.',
  contact:
  'You can reach us via our Contact page, or directly book a call using the button in the navigation bar.',
  default:
  "Thanks for reaching out! I'm the Vector Core assistant. How can I help you today? You can ask about our services, pricing, or how to contact us."
};
export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
  {
    id: '1',
    text: "Hi there! 👋 I'm the Vector Core assistant. How can I help you today?",
    sender: 'bot'
  }]
  );
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);
  const handleSend = (text: string = inputValue) => {
    if (!text.trim()) return;
    const userMsg: Message = {
      id: Date.now().toString(),
      text,
      sender: 'user'
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    // Simulate typing
    const typingId = (Date.now() + 1).toString();
    setMessages((prev) => [
    ...prev,
    {
      id: typingId,
      text: '...',
      sender: 'bot',
      isTyping: true
    }]
    );
    setTimeout(() => {
      let responseText = FAQ_RESPONSES['default'];
      const lowerText = text.toLowerCase();
      if (
      lowerText.includes('service') ||
      lowerText.includes('design') ||
      lowerText.includes('build'))
      {
        responseText = FAQ_RESPONSES['services'];
      } else if (
      lowerText.includes('price') ||
      lowerText.includes('cost') ||
      lowerText.includes('budget'))
      {
        responseText = FAQ_RESPONSES['pricing'];
      } else if (
      lowerText.includes('time') ||
      lowerText.includes('long') ||
      lowerText.includes('when'))
      {
        responseText = FAQ_RESPONSES['timeline'];
      } else if (
      lowerText.includes('contact') ||
      lowerText.includes('call') ||
      lowerText.includes('email'))
      {
        responseText = FAQ_RESPONSES['contact'];
      }
      setMessages((prev) =>
      prev.map((msg) =>
      msg.id === typingId ?
      {
        id: typingId,
        text: responseText,
        sender: 'bot'
      } :
      msg
      )
      );
    }, 1500);
  };
  const handleQuickAction = (action: string) => {
    if (action === 'Book a Call') {
      setIsOpen(false);
      navigate('/contact');
    } else {
      handleSend(action);
    }
  };
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen &&
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
            scale: 0.95
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1
          }}
          exit={{
            opacity: 0,
            y: 20,
            scale: 0.95
          }}
          transition={{
            duration: 0.2
          }}
          className="absolute bottom-16 right-0 w-[350px] h-[500px] glass-panel rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-white/10">
          
            {/* Header */}
            <div className="bg-surface p-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0 bg-background flex items-center justify-center">
                  <img
                    src="/logo.jpg"
                    alt="Vector Core"
                    className="w-full h-full object-contain"
                    style={{ mixBlendMode: 'screen', filter: 'brightness(1.1)' }}
                  />
                </div>
                <div>
                  <h3 className="font-medium text-sm">Vector Core Assistant</h3>
                  <p className="text-xs text-green-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>{' '}
                    Online
                  </p>
                </div>
              </div>
              <button
              onClick={() => setIsOpen(false)}
              className="text-muted hover:text-white transition-colors">
              
                <XIcon size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 bg-background/50">
              {messages.map((msg) =>
            <div
              key={msg.id}
              className={`flex gap-2 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}>
              
                  <div
                className={`w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center mt-1 overflow-hidden ${msg.sender === 'user' ? 'bg-surface border border-white/10' : 'bg-background border border-primary/20'}`}>
                
                    {msg.sender === 'user' ?
                <UserIcon size={12} /> :
                <img src="/logo.jpg" alt="VC" className="w-full h-full object-contain" style={{ mixBlendMode: 'screen' }} />
                }
                  </div>
                  <div
                className={`p-3 rounded-2xl text-sm ${msg.sender === 'user' ? 'bg-primary text-background font-bold rounded-tr-none' : 'bg-surface border border-white/10 text-gray-200 rounded-tl-none'}`}>
                
                    {msg.isTyping ?
                <div className="flex gap-1 items-center h-4 px-1">
                        <motion.div
                    animate={{
                      y: [0, -3, 0]
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.6,
                      delay: 0
                    }}
                    className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                  
                        <motion.div
                    animate={{
                      y: [0, -3, 0]
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.6,
                      delay: 0.2
                    }}
                    className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                  
                        <motion.div
                    animate={{
                      y: [0, -3, 0]
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.6,
                      delay: 0.4
                    }}
                    className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                  
                      </div> :

                msg.text
                }
                  </div>
                </div>
            )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            <div className="px-4 py-2 flex gap-2 overflow-x-auto no-scrollbar border-t border-white/5 bg-surface/50">
              {['Pricing', 'Services', 'Book a Call'].map((action) =>
            <button
              key={action}
              onClick={() => handleQuickAction(action)}
              className="whitespace-nowrap text-xs bg-background border border-white/10 px-3 py-1.5 rounded-full hover:border-primary hover:text-primary transition-colors">
              
                  {action}
                </button>
            )}
            </div>

            {/* Input */}
            <div className="p-4 bg-surface border-t border-white/10">
              <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2">
              
                <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 bg-background border border-white/10 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-primary transition-colors" />
              
                <button
                type="submit"
                disabled={!inputValue.trim()}
                className="w-9 h-9 rounded-full bg-primary text-background font-bold flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-opacity">
                
                  <SendIcon size={16} className="ml-0.5" />
                </button>
              </form>
            </div>
          </motion.div>
        }
      </AnimatePresence>

      <motion.button
        whileHover={{
          scale: 1.05
        }}
        whileTap={{
          scale: 0.95
        }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-primary text-background font-bold glow-cyan flex items-center justify-center">
        
        {isOpen ? <XIcon size={24} /> : <MessageSquareIcon size={24} />}
      </motion.button>
    </div>);

}
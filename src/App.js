import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AccessibilityTools from './components/AccessibilityTools';
import KakaoTalkButton from './components/KakaoTalkButton';
import Chatbot from './components/Chatbot';
import './App.css';

function App() {
  const [fontSize, setFontSize] = useState('medium');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.pageYOffset > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`App font-size-${fontSize}`}>
      <Header />
      <Hero />
      <Services />
      <Testimonials />
      <Pricing />
      <Contact />
      <Footer />

      <AccessibilityTools
        fontSize={fontSize}
        setFontSize={setFontSize}
      />

      <KakaoTalkButton />

      <Chatbot />

      {showScrollTop && (
        <button
          className="scroll-to-top"
          onClick={scrollToTop}
          aria-label="맨 위로 가기"
        >
          ↑
        </button>
      )}
    </div>
  );
}

export default App;
'use client';

import { useState, useEffect } from 'react';

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      setIsVisible(scrollTop > 300);
    };
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full flex-center transition-all duration-300 hover:scale-110 bg-white
        cursor-pointer border border-[#777777] hover:border-[#FF963C]
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}
        group
      `}
      aria-label="Scroll to top"
      style={{ padding: 0 }}
    >
      <span
        className={`
          absolute inset-0 rounded-full transition-colors duration-300 group-hover:bg-[#FF963C] pointer-events-none
        `}
        style={{ zIndex: 1 }}
      ></span>
      <svg
        className="w-8 h-8 relative z-10 group-hover:stroke-white"
        fill="none"
        stroke="#777777"
        strokeWidth={3}
        viewBox="0 0 48 48"
      >
        <polyline
          points="13,28 24,17 35,28"
          fill="none"
          strokeLinecap="square"
        />
      </svg>
    </button>
  );
}
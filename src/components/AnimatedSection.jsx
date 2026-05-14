import React, { useEffect, useRef, useState } from 'react';

const AnimatedSection = ({ children, className = '', delay = '' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Optional: stop observing once it's visible, so it only animates once
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    const currentRef = domRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }
    
    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  return (
    <div
      ref={domRef}
      className={`${className} ${isVisible ? `fade-in ${delay}` : 'opacity-0'}`}
    >
      {children}
    </div>
  );
};

export default AnimatedSection;

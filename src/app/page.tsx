"use client";

import { useEffect, useRef, useState } from "react";

export default function Home() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [clicked, setClicked] = useState(false);
  const [isPulsing, setIsPulsing] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    const card = cardRef.current;
    if (!card) return;

    const handleMouseMove = (e: MouseEvent) => {
      const xAxis = (window.innerWidth / 2 - e.pageX) / 40;
      const yAxis = (window.innerHeight / 2 - e.pageY) / 40;
      card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    };

    const handleMouseLeave = () => {
      card.style.transform = `rotateY(0deg) rotateX(0deg)`;
      setTimeout(() => {
        card.style.transition = 'transform 0.1s ease-out, box-shadow 0.5s ease';
      }, 500);
    };

    const handleMouseEnter = () => {
      card.style.transition = 'none';
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, []);

  const handleClick = () => {
    setIsPulsing(true);
    setClicked(!clicked);
    setTimeout(() => {
      setIsPulsing(false);
    }, 150);
  };

  if (!mounted) return null;

  return (
    <>
      <div className="container relative z-10" style={{ perspective: "1000px" }}>
        <div
          ref={cardRef}
          className="card"
          style={{ 
            transform: isPulsing ? 'scale(0.95)' : undefined 
          }}
        >
          <h1>Hello World</h1>
          {clicked ? (
            <p className="subtitle" style={{ color: '#ffffff' }}>
              You clicked the button! Awesome!
            </p>
          ) : (
            <p className="subtitle" style={{ color: 'var(--text-secondary)' }}>
              Welcome to your new Next.js application.
            </p>
          )}

          <button className="action-btn" onClick={handleClick}>
            Click Me
          </button>
        </div>
      </div>

      <div className="background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
    </>
  );
}

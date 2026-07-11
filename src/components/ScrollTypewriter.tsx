import React, { useState, useEffect, useRef } from 'react';
import { useInView } from 'motion/react';

interface ScrollTypewriterProps {
  text: string;
  speed?: number;
  className?: string;
  delay?: number;
}

export default function ScrollTypewriter({ text, speed = 30, className = "", delay = 0 }: ScrollTypewriterProps) {
  const [displayed, setDisplayed] = useState("");
  const containerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    
    const timeout = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        setDisplayed(text.slice(0, i + 1));
        i++;
        if (i >= text.length) {
          clearInterval(interval);
        }
      }, speed);
      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timeout);
  }, [isInView, text, speed, delay]);

  return (
    <span ref={containerRef} className={className}>
      {displayed}
      {isInView && displayed.length < text.length && (
        <span className="inline-block w-1 h-3 ml-0.5 bg-[#ff8e94] animate-pulse align-middle" />
      )}
    </span>
  );
}

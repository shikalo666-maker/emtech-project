import React, { useState, useEffect, useRef } from 'react';

interface AnimatedNumberProps {
  value: number;
  duration?: number;
  className?: string;
}

export default function AnimatedNumber({ value, duration = 1000, className = "" }: AnimatedNumberProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const [isAnimating, setIsAnimating] = useState(false);
  const animationRef = useRef<number>();
  const startTimeRef = useRef<number>();
  const startValueRef = useRef<number>();

  useEffect(() => {
    if (displayValue === value) return;

    // Cancel any ongoing animation
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }

    setIsAnimating(true);
    startValueRef.current = displayValue;
    startTimeRef.current = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - (startTimeRef.current || 0);
      const progress = Math.min(elapsed / duration, 1);
      
      // Linear interpolation
      const currentValue = Math.round(
        startValueRef.current! + (value - startValueRef.current!) * progress
      );

      setDisplayValue(currentValue);

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        setIsAnimating(false);
        setDisplayValue(value);
      }
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [value, duration]);

  return (
    <span className={`${className} ${isAnimating ? 'transition-all duration-75' : ''}`}>
      {displayValue}
    </span>
  );
}

// Example usage component
export function VisaCountdown() {
  const [days, setDays] = useState(3);
  const [hours, setHours] = useState(14);
  const [minutes, setMinutes] = useState(22);

  useEffect(() => {
    const timer = setInterval(() => {
      setMinutes(prev => {
        if (prev > 0) return prev - 1;
        
        setHours(h => {
          if (h > 0) return h - 1;
          
          setDays(d => (d > 0 ? d - 1 : 0));
          return 23;
        });
        
        return 59;
      });
    }, 60000); // Update every minute

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="glass rounded-xl p-4 border-l-4 border-l-red-500 neon-glow-red mb-8">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-mono uppercase tracking-widest text-red-500 font-bold flex items-center gap-2">
          <ShieldAlert size={12} /> Visa Status: Critical
        </span>
        <Activity size={12} className="text-red-500 animate-pulse" />
      </div>
      <div className="flex gap-4 items-end">
        <div>
          <AnimatedNumber 
            value={days} 
            duration={800}
            className="text-3xl font-display font-bold"
          />
          <span className="text-[10px] font-mono opacity-50 ml-1">DAYS</span>
        </div>
        <div className="text-2xl font-display font-bold opacity-30">:</div>
        <div>
          <AnimatedNumber 
            value={hours} 
            duration={600}
            className="text-xl font-display font-bold"
          />
          <span className="text-[10px] font-mono opacity-50 ml-1">HRS</span>
        </div>
        <div className="text-2xl font-display font-bold opacity-30">:</div>
        <div>
          <AnimatedNumber 
            value={minutes} 
            duration={400}
            className="text-xl font-display font-bold"
          />
          <span className="text-[10px] font-mono opacity-50 ml-1">MIN</span>
        </div>
      </div>
    </div>
  );
}

import { ShieldAlert, Activity } from 'lucide-react';

import { useState, useEffect, useRef, RefObject } from 'react';

interface UseCounterOptions {
  duration?: number;
  startOnView?: boolean;
  decimals?: number;
}

export function useCounter(
  targetValue: number | string,
  options: UseCounterOptions = {}
) {
  const { duration = 2000, startOnView = true, decimals = 0 } = options;
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(!startOnView);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const elementRef = useRef<HTMLSpanElement | null>(null);

  // Parse the target value
  const parseValue = (value: number | string): number => {
    if (typeof value === 'number') return value;
    
    // Handle formats like "700,000+", "1.2M+", "22%"
    const str = value.toString().replace(/,/g, '').replace(/\+/g, '').replace(/%/g, '');
    
    if (str.includes('M')) {
      return parseFloat(str.replace('M', '')) * 1000000;
    }
    if (str.includes('K')) {
      return parseFloat(str.replace('K', '')) * 1000;
    }
    
    return parseFloat(str) || 0;
  };

  const target = parseValue(targetValue);
  const isPercentage = typeof targetValue === 'string' && targetValue.includes('%');
  const hasPlus = typeof targetValue === 'string' && targetValue.includes('+');

  useEffect(() => {
    if (!startOnView || isVisible) {
      let startTime: number | null = null;
      let animationFrame: number;

      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        
        // Easing function for smooth animation
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const currentCount = easeOutQuart * target;
        
        setCount(currentCount);
        
        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        } else {
          setCount(target);
        }
      };

      animationFrame = requestAnimationFrame(animate);
      
      return () => {
        if (animationFrame) {
          cancelAnimationFrame(animationFrame);
        }
      };
    }
  }, [target, duration, isVisible, startOnView]);

  useEffect(() => {
    if (startOnView && elementRef.current) {
      observerRef.current = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setIsVisible(true);
              if (observerRef.current && elementRef.current) {
                observerRef.current.unobserve(elementRef.current);
              }
            }
          });
        },
        { threshold: 0.1 }
      );

      observerRef.current.observe(elementRef.current);
    }

    return () => {
      if (observerRef.current && elementRef.current) {
        observerRef.current.unobserve(elementRef.current);
      }
    };
  }, [startOnView]);

  const formatValue = (value: number): string => {
    let formatted = value.toFixed(decimals);
    
    // Format large numbers with commas
    if (value >= 1000000) {
      formatted = (value / 1000000).toFixed(decimals === 0 ? 1 : decimals);
      return formatted.replace(/\.0$/, '') + 'M';
    } else if (value >= 1000) {
      formatted = value.toLocaleString('en-US', { 
        maximumFractionDigits: decimals 
      });
    } else {
      formatted = value.toFixed(decimals);
    }
    
    if (isPercentage) {
      return formatted + '%';
    }
    if (hasPlus) {
      return formatted + '+';
    }
    
    return formatted;
  };

  return {
    count: formatValue(count),
    rawCount: count,
    elementRef: elementRef as RefObject<HTMLSpanElement>,
    isVisible
  };
}


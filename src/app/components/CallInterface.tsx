"use client";
import { useState, useEffect, useRef } from "react";

interface CallInterfaceProps {
  onTimerReset?: () => void;
}

export default function CallInterface({ onTimerReset }: CallInterfaceProps) {
  const [callTime, setCallTime] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const componentRef = useRef<HTMLDivElement>(null);

  // Intersection Observer to detect when component is visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        setIsVisible(visible);
        
        // Reset timer when component becomes invisible
        if (!visible) {
          setCallTime(0);
          onTimerReset?.();
        }
      },
      {
        threshold: 0.1, // Trigger when 10% of component is visible
        rootMargin: '0px 0px -50px 0px' // Add some margin to trigger earlier
      }
    );

    const currentRef = componentRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [onTimerReset]);

  // Timer effect - only run when component is visible
  useEffect(() => {
    if (!isVisible) return;

    const interval = setInterval(() => {
      setCallTime(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isVisible]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div ref={componentRef} className="w-full h-full bg-gray-800 flex flex-col">
      {/* Status Bar */}
      <div className="flex justify-between items-center px-3 sm:px-4 lg:px-6 py-1 sm:py-1.5 lg:py-2 text-white text-xs sm:text-sm">
        <div>11:58</div>
        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-orange-500 rounded-full"></div>
        <div className="flex items-center space-x-0.5 sm:space-x-1">
          <div className="w-3 h-2 sm:w-4 sm:h-3 border border-white rounded-sm">
            <div className="w-full h-full bg-white rounded-sm"></div>
          </div>
          <div className="w-3 h-2 sm:w-4 sm:h-3 border border-white rounded-sm">
            <div className="w-3/4 h-full bg-white rounded-sm"></div>
          </div>
          <div className="w-4 h-2 sm:w-6 sm:h-3 border border-white rounded-sm">
            <div className="w-4/5 h-full bg-white rounded-sm"></div>
          </div>
        </div>
      </div>

      {/* Call Info */}
      <div className="flex-1 flex flex-col items-center justify-center text-white">
        <div className="flex items-center mb-1 sm:mb-1.5 lg:mb-2">
          <h1 className="text-lg sm:text-2xl lg:text-3xl font-light">AI Caller</h1>
          <div className="ml-1.5 sm:ml-2 w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 bg-blue-500 rounded-full flex items-center justify-center">
            <div className="w-1.5 h-1.5 sm:w-1.5 sm:h-1.5 lg:w-2 lg:h-2 bg-white rounded-full"></div>
          </div>
        </div>
        <p className="text-gray-400 text-sm sm:text-base lg:text-lg">{formatTime(callTime)}</p>
      </div>

      {/* Call Controls */}
      <div className="px-4 sm:px-6 lg:px-8 pb-4 sm:pb-6 lg:pb-8 flex flex-col items-center">
        <div className="flex justify-center gap-1 sm:gap-1.5 lg:gap-2 mb-4 sm:mb-6 lg:mb-8">
          {/* Top Row */}
          <button className="w-8 h-8 sm:w-12 sm:h-12 lg:w-16 lg:h-16 bg-gray-600 rounded-full flex items-center justify-center">
            <svg className="w-3 h-3 sm:w-4 sm:h-4 lg:w-6 lg:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 6l12 12" />
            </svg>
          </button>
          
          <button className="w-8 h-8 sm:w-12 sm:h-12 lg:w-16 lg:h-16 bg-gray-600 rounded-full flex items-center justify-center">
            <svg className="w-3 h-3 sm:w-4 sm:h-4 lg:w-6 lg:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
          </button>
          
          <button className="w-8 h-8 sm:w-12 sm:h-12 lg:w-16 lg:h-16 bg-white rounded-full flex items-center justify-center">
            <svg className="w-3 h-3 sm:w-4 sm:h-4 lg:w-6 lg:h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
            </svg>
          </button>
        </div>

        <div className="flex justify-center gap-1 sm:gap-1.5 lg:gap-2 mb-4 sm:mb-6 lg:mb-8">
          {/* Bottom Row */}
          <button className="w-8 h-8 sm:w-12 sm:h-12 lg:w-16 lg:h-16 bg-gray-600 rounded-full flex items-center justify-center">
            <svg className="w-3 h-3 sm:w-4 sm:h-4 lg:w-6 lg:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
          
          <button className="w-8 h-8 sm:w-12 sm:h-12 lg:w-16 lg:h-16 bg-gray-600 rounded-full flex items-center justify-center">
            <svg className="w-3 h-3 sm:w-4 sm:h-4 lg:w-6 lg:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>
          
          <button className="w-8 h-8 sm:w-12 sm:h-12 lg:w-16 lg:h-16 bg-gray-600 rounded-full flex items-center justify-center">
            <svg className="w-3 h-3 sm:w-4 sm:h-4 lg:w-6 lg:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </button>
        </div>

        {/* End Call Button */}
        <div className="flex justify-center">
          <button className="w-10 h-10 sm:w-14 sm:h-14 lg:w-20 lg:h-20 bg-red-500 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function IPhonePage() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const startAnimation = () => {
      const timers = [
        setTimeout(() => setStep(1), 0),      // AI message appears immediately
        setTimeout(() => setStep(2), 2000),   // Typing dots before user message
        setTimeout(() => setStep(3), 3000),   // User message
        setTimeout(() => setStep(4), 5000),   // Typing dots before AI reply
        setTimeout(() => setStep(5), 6000),   // AI reply with link
        // After all messages are visible, wait 2 seconds then reset and restart
        setTimeout(() => {
          setStep(0);
          // Restart the animation immediately after reset
          setTimeout(startAnimation, 0);
        }, 8000), // 6s for final message + 2s pause = 8s total
      ];
      return timers;
    };

    const timers = startAnimation();
    return () => timers.forEach(clearTimeout);
  }, []);
  return (
    <div className="flex justify-center items-center my-4 px-4">
      <div 
        className="relative bg-white rounded-[2rem] sm:rounded-[3rem] shadow-2xl"
        style={{
          width: '280px',
          height: '560px',
          // Larger size for better visibility
        }}
      >
        {/* iPhone Frame */}
        <div className="absolute inset-0 bg-black rounded-[2rem] sm:rounded-[3rem] border-2 sm:border-4 border-gray-300"></div>
        
        {/* iPhone 14 Image Overlay */}
        <Image
          src="/iPhone_14.png"
          alt="iPhone 14"
          fill
          className="object-cover absolute inset-0 z-0 rounded-[2rem] sm:rounded-[3rem]"
          priority
        />
        
        {/* Screen Area */}
        <div 
          className="absolute inset-1 sm:inset-2 bg-white rounded-[1.5rem] sm:rounded-[2.5rem] overflow-hidden flex flex-col z-10"
          style={{
            top: '6px',
            left: '6px',
            right: '6px',
            bottom: '6px'
          }}
        >
          {/* Chat Messages - Overlay on top of iPhone image */}
          <div className="flex-1 flex flex-col relative z-10" style={{ backgroundColor: '#f5f5f5' }}>
            {/* Header */}
            <div className="flex items-center p-3 sm:p-4 bg-white border-b border-gray-200">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-500 rounded-full flex items-center justify-center relative">
                <div className="w-4 h-4 sm:w-5 sm:h-5 bg-white rounded-sm"></div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 sm:w-4 sm:h-4 bg-green-500 rounded-full border-2 border-white"></div>
              </div>
              <div className="ml-3 sm:ml-4">
                <div className="text-sm sm:text-base font-semibold text-black">AI Developer</div>
                <div className="text-sm text-gray-500">1-(566)-455-4555</div>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 p-3 sm:p-4 space-y-3 sm:space-y-4 overflow-y-auto">
              {/* Step 1 → AI Message */}
              {step >= 1 && (
                <div className="opacity-0 animate-[fadeIn_0.5s_ease-in-out_forwards]">
                  <div className="bg-gray-200 text-black rounded-lg px-3 sm:px-4 py-2 sm:py-3 max-w-[80%] text-sm sm:text-base text-left">
                    What would you like to build?
                  </div>
                </div>
              )}

              {/* Step 2 → Typing dots before user message */}
              {step === 2 && (
                <div className="flex space-x-1 pl-3">
                  <span className="w-3 h-3 bg-gray-400 rounded-full animate-bounce" />
                  <span className="w-3 h-3 bg-gray-400 rounded-full animate-bounce delay-200" />
                  <span className="w-3 h-3 bg-gray-400 rounded-full animate-bounce delay-400" />
                </div>
              )}

              {/* Step 3 → User Message */}
              {step >= 3 && (
                <div className="opacity-0 animate-[fadeIn_0.5s_ease-in-out_forwards]">
                  <div className="bg-blue-500 text-white rounded-lg px-3 sm:px-4 py-2 sm:py-3 max-w-[80%] ml-auto text-sm sm:text-base text-left">
                    I want to build a Facebook clone with backend integration.
                  </div>
                </div>
              )}

              {/* Step 4 → Typing indicator before AI reply */}
              {step === 4 && (
                <div className="flex space-x-1 pl-3">
                  <span className="w-3 h-3 bg-gray-400 rounded-full animate-bounce" />
                  <span className="w-3 h-3 bg-gray-400 rounded-full animate-bounce delay-200" />
                  <span className="w-3 h-3 bg-gray-400 rounded-full animate-bounce delay-400" />
                </div>
              )}

              {/* Step 5 → AI reply with link */}
              {step >= 5 && (
                <div className="opacity-0 animate-[fadeIn_0.5s_ease-in-out_forwards]">
                  <div className="bg-gray-200 text-black rounded-lg px-3 sm:px-4 py-2 sm:py-3 max-w-[80%] text-sm sm:text-base text-left">
                    Here a link to view your facebook clone
                  </div>
                  <div className="bg-white text-blue-600 border border-gray-300 rounded-lg px-3 sm:px-4 py-2 sm:py-3 max-w-[80%] text-sm sm:text-base text-left mt-2 sm:mt-3">
                    http://websitetest.com
                  </div>
                </div>
              )}
            </div>

            {/* Input Bar */}
            <div className="bg-white border-t border-gray-200 p-3 sm:p-4">
              <div className="flex items-center">
                <input 
                  type="text" 
                  placeholder="Write a message" 
                  className="flex-1 text-sm sm:text-base px-3 sm:px-4 py-2 sm:py-3 border-0 outline-none"
                  disabled
                />
                <div className="ml-2 sm:ml-3">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" transform="rotate(45 12 12)" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Home Indicator */}
        <div className="absolute bottom-2 sm:bottom-3 left-1/2 transform -translate-x-1/2 w-28 sm:w-36 h-1 sm:h-1.5 bg-white rounded-full opacity-60"></div>
      </div>
    </div>
  );
}

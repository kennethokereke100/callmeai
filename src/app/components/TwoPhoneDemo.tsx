"use client";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import CallInterface from "./CallInterface";

interface TwoPhoneDemoProps {
  activeTab?: string;
}

export default function TwoPhoneDemo({ activeTab = "text" }: TwoPhoneDemoProps) {
  const [step, setStep] = useState(0);
  const [rightStep, setRightStep] = useState(0);
  const [animationKey, setAnimationKey] = useState(0); // Key to force re-render of animation

  // Function to reset animation sequence
  const resetAnimation = useCallback(() => {
    setStep(0);
    setRightStep(0);
    setAnimationKey(prev => prev + 1); // Force re-render of animation
  }, []);

  useEffect(() => {
    // Reset states when tab changes
    setStep(0);
    setRightStep(0);

    let animationTimers: NodeJS.Timeout[] = [];

    const startAnimation = () => {
      if (activeTab === "call") {
        // Call tab: wait 2 seconds then show right phone
        animationTimers = [
          setTimeout(() => setRightStep(1), 2000), // Start right phone loader after 2 seconds
          setTimeout(() => setRightStep(2), 5000), // Show Airbnb screen after 5 seconds
          setTimeout(() => {
            setStep(0);
            setRightStep(0);
            // Restart the animation after showing Airbnb for 4 seconds
            setTimeout(startAnimation, 0);
          }, 9000), // Reset after 9 seconds total
        ];
      } else if (activeTab === "text") {
        // Text tab: original chat animation
        animationTimers = [
          setTimeout(() => setStep(1), 0), // AI first msg
          setTimeout(() => setStep(2), 1000), // Typing dots before user msg
          setTimeout(() => setStep(3), 1500), // User msg
          setTimeout(() => setStep(4), 2500), // Typing dots before AI reply
          setTimeout(() => setStep(5), 3000), // AI link msg
          setTimeout(() => setStep(6), 4000), // Typing dots before link
          setTimeout(() => setStep(7), 4500), // Link
          setTimeout(() => setRightStep(1), 6000), // Start right phone loader (after all left messages)
          setTimeout(() => setRightStep(2), 9000), // Show Airbnb screen
          setTimeout(() => {
            setStep(0);
            setRightStep(0);
            // Restart the animation
            setTimeout(startAnimation, 0);
          }, 14000), // Reset
        ];
      }
    };

    // Only start animation if not deploy tab
    if (activeTab !== "deploy") {
      // Small delay to prevent flashing when switching tabs
      const startTimer = setTimeout(() => {
        startAnimation();
      }, 100);

      return () => {
        clearTimeout(startTimer);
        animationTimers.forEach(clearTimeout);
      };
    }

    return () => {
      animationTimers.forEach(clearTimeout);
    };
  }, [activeTab, animationKey]);

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white flex flex-row justify-center gap-1 sm:gap-4 lg:gap-8">
      {/* Left iPhone */}
      <div className="relative w-[170px] h-[340px] sm:w-[180px] sm:h-[360px] lg:w-[250px] lg:h-[500px] bg-black rounded-[21px] sm:rounded-[25px] lg:rounded-[35px] p-1 sm:p-1.5 lg:p-2">
        <Image
          src="/iPhone_14.png"
          alt="iPhone"
          width={250}
          height={500}
          className="absolute inset-0 z-0 object-cover rounded-[21px] sm:rounded-[25px] lg:rounded-[35px]"
        />
        <div className="w-full h-full bg-white rounded-[17px] sm:rounded-[20px] lg:rounded-[28px] overflow-hidden flex flex-col relative z-10">
          {activeTab === "call" ? (
            <CallInterface onTimerReset={resetAnimation} />
          ) : (
            <>
              {/* Header */}
              <div className="flex items-center p-1.5 sm:p-2 lg:p-3 bg-white border-b border-gray-200">
                <div className="w-4 h-4 sm:w-6 sm:h-6 lg:w-8 lg:h-8 bg-blue-500 rounded-full flex items-center justify-center relative">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 lg:w-4 lg:h-4 bg-white rounded-sm"></div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 sm:w-2 sm:h-2 lg:w-3 lg:h-3 bg-green-500 rounded-full border border-white"></div>
                </div>
                <div className="ml-1.5 sm:ml-2 lg:ml-3">
                  <div className="text-xs sm:text-sm lg:text-sm font-semibold text-black">AI Developer</div>
                  <div className="text-xs sm:text-xs lg:text-xs text-gray-500">1-(566)-455-4555</div>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 p-1.5 sm:p-2 lg:p-3 space-y-1.5 sm:space-y-2 lg:space-y-3 overflow-y-auto" style={{ backgroundColor: '#f5f5f5' }}>
                {step >= 1 && (
                  <div className="bg-gray-200 text-black rounded-lg px-2 sm:px-2.5 lg:px-3 py-1 sm:py-1.5 lg:py-2 max-w-[80%] text-xs sm:text-xs lg:text-sm opacity-0 animate-[fadeIn_0.5s_ease-in-out_forwards] text-left">
                    What would you like me to build?
                  </div>
                )}
                
                {/* Typing dots before user message */}
                {step === 2 && (
                  <div className="flex space-x-0.5 sm:space-x-1 pl-1.5 sm:pl-2">
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full animate-bounce delay-200" />
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full animate-bounce delay-400" />
                  </div>
                )}
                
                {step >= 3 && (
                  <div className="bg-blue-500 text-white rounded-lg px-2 sm:px-2.5 lg:px-3 py-1 sm:py-1.5 lg:py-2 max-w-[80%] ml-auto text-xs sm:text-xs lg:text-sm opacity-0 animate-[fadeIn_0.5s_ease-in-out_forwards] text-left">
                    Let&apos;s build Airbnb
                  </div>
                )}
                
                {/* Typing dots before AI reply */}
                {step === 4 && (
                  <div className="flex space-x-0.5 sm:space-x-1 pl-1.5 sm:pl-2">
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full animate-bounce delay-200" />
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full animate-bounce delay-400" />
                  </div>
                )}
                
                {step >= 5 && (
                  <div className="bg-gray-200 text-black rounded-lg px-2 sm:px-2.5 lg:px-3 py-1 sm:py-1.5 lg:py-2 max-w-[80%] text-xs sm:text-xs lg:text-sm opacity-0 animate-[fadeIn_0.5s_ease-in-out_forwards] text-left">
                    Here is a link to view your Airbnb clone
                  </div>
                )}
                
                {/* Typing dots before link */}
                {step === 6 && (
                  <div className="flex space-x-0.5 sm:space-x-1 pl-1.5 sm:pl-2">
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full animate-bounce delay-200" />
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full animate-bounce delay-400" />
                  </div>
                )}
                
                {step >= 7 && (
                  <div className="bg-white text-blue-600 border border-gray-300 rounded-lg px-2 sm:px-2.5 lg:px-3 py-1 sm:py-1.5 lg:py-2 text-xs sm:text-xs lg:text-sm max-w-[80%] opacity-0 animate-[fadeIn_0.5s_ease-in-out_forwards] text-left">
                    http://websitetest.com
                  </div>
                )}
              </div>

              {/* Input Bar */}
              <div className="bg-white border-t border-gray-200 p-1.5 sm:p-2 lg:p-3">
                <div className="flex items-center">
                  <input 
                    type="text" 
                    placeholder="Write a message" 
                    className="flex-1 text-xs sm:text-xs lg:text-sm px-2 sm:px-2.5 lg:px-3 py-1 sm:py-1.5 lg:py-2 border-0 outline-none"
                    disabled
                  />
                  <div className="ml-1 sm:ml-1.5 lg:ml-2">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" transform="rotate(45 12 12)" />
                    </svg>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Right iPhone */}
      <div className="relative w-[170px] h-[340px] sm:w-[180px] sm:h-[360px] lg:w-[250px] lg:h-[500px] bg-black rounded-[21px] sm:rounded-[25px] lg:rounded-[35px] p-1 sm:p-1.5 lg:p-2">
        <Image
          src="/iPhone_14.png"
          alt="iPhone"
          width={250}
          height={500}
          className="absolute inset-0 z-0 object-cover rounded-[21px] sm:rounded-[25px] lg:rounded-[35px]"
        />
        <div className="w-full h-full bg-white rounded-[17px] sm:rounded-[20px] lg:rounded-[28px] overflow-hidden flex items-center justify-center relative z-10">
          {rightStep === 0 && <div />} 
          {rightStep === 1 && (
            <div className="w-6 h-6 sm:w-8 sm:h-8 lg:w-12 lg:h-12 border-2 sm:border-3 lg:border-4 border-red-500 border-t-transparent rounded-full animate-spin mx-auto" />
          )}
          {rightStep === 2 && (
            <div className="w-full h-full opacity-0 animate-[fadeIn_0.5s_ease-in-out_forwards]">
              <Image
                src="/airbnb1.png"
                alt="Airbnb App"
                width={250}
                height={500}
                className="w-full h-full object-cover rounded-[17px] sm:rounded-[20px] lg:rounded-[28px] object-top"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

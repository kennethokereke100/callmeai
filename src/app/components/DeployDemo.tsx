"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function DeployDemo() {
  const [showLines, setShowLines] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowLines(true);
      setTimeout(() => setShowLines(false), 2000);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-20 relative mt-8">
      {/* Left iPhone with Airbnb */}
      <div className="relative w-[250px] h-[500px] bg-black rounded-[35px] p-2">
        <Image
          src="/iPhone_14.png"
          alt="iPhone"
          width={250}
          height={500}
          className="absolute inset-0 z-0"
        />
        <div className="w-full h-full bg-white rounded-[28px] overflow-hidden relative z-10">
          <Image
            src="/airbnb1.png"
            alt="Airbnb App"
            width={250}
            height={500}
            className="w-full h-full object-cover object-top rounded-[28px]"
          />
        </div>
      </div>

      {/* Animated Connecting Lines - Desktop (side by side) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none hidden xl:block">
        {/* Line to Web */}
        <div className={`absolute w-40 h-0.5 bg-black transition-all duration-1000 ${
          showLines ? 'opacity-100' : 'opacity-0'
        }`} style={{
          transform: 'rotate(-15deg)',
          left: '250px',
          top: '150px'
        }}></div>
        
        {/* Line to iOS */}
        <div className={`absolute w-40 h-0.5 bg-black transition-all duration-1000 delay-300 ${
          showLines ? 'opacity-100' : 'opacity-0'
        }`} style={{
          transform: 'rotate(0deg)',
          left: '250px',
          top: '250px'
        }}></div>
        
        {/* Line to Android */}
        <div className={`absolute w-40 h-0.5 bg-black transition-all duration-1000 delay-600 ${
          showLines ? 'opacity-100' : 'opacity-0'
        }`} style={{
          transform: 'rotate(15deg)',
          left: '250px',
          top: '350px'
        }}></div>
      </div>

      {/* Animated Connecting Lines - Mobile/Tablet (stacked) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none xl:hidden hidden">
        {/* Line to Web */}
        <div className={`absolute w-0 h-24 transition-all duration-1000 ${
          showLines ? 'opacity-100' : 'opacity-0'
        }`} style={{
          left: '75px',
          top: '498px',
          borderLeft: '2px dashed black',
          transform: 'rotate(-20deg)'
        }}></div>
        
        {/* Line to iOS */}
        <div className={`absolute w-0 h-24 transition-all duration-1000 delay-300 ${
          showLines ? 'opacity-100' : 'opacity-0'
        }`} style={{
          left: '125px',
          top: '498px',
          borderLeft: '2px dashed black',
          transform: 'rotate(0deg)'
        }}></div>
        
        {/* Line to Android */}
        <div className={`absolute w-0 h-24 transition-all duration-1000 delay-600 ${
          showLines ? 'opacity-100' : 'opacity-0'
        }`} style={{
          left: '175px',
          top: '498px',
          borderLeft: '2px dashed black',
          transform: 'rotate(20deg)'
        }}></div>
      </div>

      {/* Platform Icons */}
      <div className="flex flex-row lg:flex-col gap-20 lg:gap-12 justify-center">
        {/* Web Icon */}
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 bg-white rounded-lg shadow-lg flex items-center justify-center">
            <Image
              src="/webicons.png"
              alt="Web"
              width={40}
              height={40}
              className="w-10 h-10"
            />
          </div>
          <span className="text-base font-medium text-gray-700 mt-3">Web</span>
        </div>

        {/* iOS Icon */}
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 bg-white rounded-lg shadow-lg flex items-center justify-center">
            <Image
              src="/appple.png"
              alt="iOS"
              width={40}
              height={40}
              className="w-10 h-10"
            />
          </div>
          <span className="text-base font-medium text-gray-700 mt-3">iOS</span>
        </div>

        {/* Android Icon */}
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 bg-white rounded-lg shadow-lg flex items-center justify-center">
            <Image
              src="/andriod.png"
              alt="Android"
              width={40}
              height={40}
              className="w-10 h-10"
            />
          </div>
          <span className="text-base font-medium text-gray-700 mt-3">Android</span>
        </div>
      </div>
    </div>
  );
}

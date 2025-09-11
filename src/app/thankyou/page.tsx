"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";

export default function ThankYouPage() {
  useEffect(() => {
    // Trigger confetti animation on component mount
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval: NodeJS.Timeout = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      
      // Launch confetti from the left edge
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      });
      
      // Launch confetti from the right edge
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      });
    }, 250);

    // Cleanup function
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 page-container">
      <div className="max-w-4xl mx-auto text-center w-full">
        {/* Header */}
        <h1
          className="heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl mb-6"
          style={{
            fontWeight: "var(--font-weight-semibold)",
            lineHeight: "var(--line-height-tight)",
            color: "var(--color-text-primary)",
          }}
        >
          Thank You
        </h1>

        {/* Description */}
        <p
          className="paragraph text-base sm:text-lg lg:text-xl px-4 mb-8"
          style={{
            fontWeight: "var(--font-weight-regular)",
            lineHeight: "var(--line-height-normal)",
            color: "var(--color-text-gray700)",
            maxWidth: "600px",
            margin: "0 auto",
          }}
        >
          Check your messages for a confirmation and stay tuned for more updates on our MVP.
        </p>

        {/* Optional: Add a subtle animation or icon */}
        <div className="mt-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full">
            <svg
              className="w-8 h-8 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

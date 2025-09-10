"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import HowItWorks from "./howitworks";
import LastSection from "./lastsection";
import Footer from "./footer";
import PhoneNumberInput from "./components/PhoneNumberInput";
import IPhonePage from "./components/iPhonePage";

export default function Page() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Navbar */}
      <header
        className={`sticky top-0 z-50 flex justify-between items-center px-4 sm:px-6 lg:px-12 py-4 sm:py-6 transition-all duration-300 ${
          isScrolled ? "" : "bg-cover bg-center bg-no-repeat"
        }`}
        style={
          !isScrolled
            ? {
                backgroundImage: "url('/backgroundimage.jpg')",
                backgroundPosition: "center top",
                backgroundColor: "transparent",
              }
            : { backgroundColor: "transparent" }
        }
      >
        <div
          className="text-lg sm:text-xl lg:text-2xl font-bold"
          style={{
            color: "var(--color-text-primary)",
            fontWeight: "var(--font-weight-bold)",
          }}
        >
          Call&apos;em AI
        </div>

        <div className="flex gap-2 sm:gap-4">
          <button
            className="button-primary text-sm sm:text-base px-3 sm:px-6 h-12 sm:h-14 flex items-center justify-center"
            style={{
              fontWeight: "var(--font-weight-semibold)",
              borderRadius: "var(--button-primary-border-radius)",
              backgroundColor: "var(--color-button-primary-bg)",
              color: "var(--color-button-primary-text)",
            }}
            onClick={() => {
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }}
          >
            Join Waitlist
          </button>
        </div>
      </header>

      <main
        className="relative min-h-screen w-full bg-cover bg-center bg-no-repeat -mt-0"
        style={{
          backgroundImage: "url('/backgroundimage.jpg')",
          backgroundPosition: "center top",
        }}
      >
        {/* Subtle overlay for readability */}
        <div className="absolute inset-0 bg-white/10"></div>

        {/* Hero Section */}
        <section
          id="hero-section"
          className="relative z-10 flex flex-col items-center justify-center text-center px-4 sm:px-6"
          style={{
            minHeight: "calc(100vh - 120px)",
          }}
        >
          {/* Badge */}
          <span
            className="border rounded-full px-4 py-1 mb-6"
            style={{
              fontSize: "var(--font-size-nav)",
              fontWeight: "var(--font-weight-regular)",
              color: "var(--color-text-primary)",
              borderColor: "var(--color-text-primary)",
              backgroundColor: "var(--color-button-secondary-bg)",
            }}
          >
            Coming soon
          </span>

          {/* Main Heading */}
          <h1
            className="heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl"
            style={{
              fontWeight: "var(--font-weight-semibold)",
              lineHeight: "var(--line-height-tight)",
              color: "var(--color-text-primary)",
              margin: "0 0 var(--spacing-lg) 0",
            }}
          >
            AI-powered apps, built by phone
          </h1>

          {/* Subtitle Paragraph */}
          <p
            className="paragraph text-base sm:text-lg lg:text-xl px-4"
            style={{
              fontWeight: "var(--font-weight-regular)",
              lineHeight: "var(--line-height-normal)",
              color: "var(--color-text-gray700)",
              margin: "0 0 var(--spacing-xl) 0",
              maxWidth: "600px",
            }}
          >
            Text or call a number to generate, deploy, and launch apps instantly.
          </p>

          {/* Waitlist Form */}
          <form className="mt-10 flex flex-col items-center justify-center w-full max-w-lg">
            <div className="flex flex-col xl:flex-row w-full gap-4">
              <div className="flex flex-col w-full xl:w-auto xl:flex-1">
                <PhoneNumberInput
                  placeholder="Enter phone number"
                  className="w-full h-12 sm:h-14"
                />
                <p className="text-sm text-gray-500 mt-2 text-center xl:text-left">
                  Enter your phone number to get early access updates — no spam,
                  ever.
                </p>
              </div>
              <button
                type="submit"
                className="button-primary w-full xl:w-40 h-12 sm:h-14 text-sm sm:text-base whitespace-nowrap flex items-center justify-center"
                style={{
                  fontWeight: "var(--font-weight-semibold)",
                  borderRadius: "var(--button-primary-border-radius)",
                  backgroundColor: "var(--color-button-primary-bg)",
                  color: "var(--color-button-primary-text)",
                }}
              >
                Join Waitlist
              </button>
            </div>
          </form>

          {/* iPhone Component */}
          <IPhonePage />
        </section>
      </main>

      {/* How It Works Section */}
      <HowItWorks />

      {/* Last Section */}
      <LastSection />

      {/* Footer */}
      <Footer />
    </>
  );
}

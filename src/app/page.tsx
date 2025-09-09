"use client";

import Image from "next/image";
import HowItWorks from "./howitworks";
import LastSection from "./lastsection";
import Footer from "./footer";

export default function Page() {
  return (
    <>
      <main
        className="relative min-h-screen w-full bg-cover bg-center"
        style={{ backgroundImage: "url('/backgroundimage.jpg')" }}
      >
        {/* Subtle overlay for readability */}
        <div className="absolute inset-0 bg-white/10"></div>
        
        {/* Navbar */}
        <header className="relative z-10 flex justify-between items-center px-12 py-6">
          <div 
            className="text-2xl font-bold"
            style={{ 
              color: 'var(--color-text-primary)',
              fontSize: 'var(--font-size-button)',
              fontWeight: 'var(--font-weight-bold)'
            }}
          >
            Call&apos;em AI
          </div>
          
          <div className="flex gap-4">
            <button 
              className="button-primary"
              style={{
                fontSize: 'var(--font-size-button)',
                fontWeight: 'var(--font-weight-semibold)',
                padding: 'var(--button-primary-padding)',
                borderRadius: 'var(--button-primary-border-radius)',
                backgroundColor: 'var(--color-button-primary-bg)',
                color: 'var(--color-button-primary-text)'
              }}
            >
              Waitlist
            </button>
          </div>
        </header>

        {/* Hero Section */}
        <section 
          className="relative z-10 flex flex-col items-center justify-center text-center px-6"
          style={{ 
            minHeight: 'calc(100vh - 120px)',
            marginTop: 'var(--spacing-xl)'
          }}
        >
          {/* Badge */}
          <span 
            className="border rounded-full px-4 py-1 mb-6"
            style={{
              fontSize: 'var(--font-size-nav)',
              fontWeight: 'var(--font-weight-regular)',
              color: 'var(--color-text-primary)',
              borderColor: 'var(--color-text-primary)',
              backgroundColor: 'var(--color-button-secondary-bg)'
            }}
          >
            Coming soon
          </span>
          
          {/* Main Heading */}
          <h1 
            className="heading"
            style={{
              fontSize: 'var(--font-size-h1)',
              fontWeight: 'var(--font-weight-semibold)',
              lineHeight: 'var(--line-height-tight)',
              color: 'var(--color-text-primary)',
              margin: '0 0 var(--spacing-lg) 0'
            }}
          >
            AI-powered apps, built by phone
          </h1>
          
          {/* Subtitle Paragraph */}
          <p 
            className="paragraph"
            style={{
              fontSize: 'var(--font-size-paragraph)',
              fontWeight: 'var(--font-weight-regular)',
              lineHeight: 'var(--line-height-normal)',
              color: 'var(--color-text-gray700)',
              margin: '0 0 var(--spacing-xl) 0',
              maxWidth: '600px'
            }}
          >
            Text or call a number to generate, deploy, and launch apps instantly.
          </p>
          
          {/* Waitlist Form */}
          <form className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <input
              type="email"
              placeholder="Enter email address"
              className="w-64 rounded-md border border-gray-300 px-4 py-3 bg-white text-black placeholder:text-black/60 focus:border-black focus:ring-black focus:outline-none focus:ring-1"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-md bg-black text-white font-semibold hover:opacity-90 transition"
            >
              Waitlist
            </button>
          </form>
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

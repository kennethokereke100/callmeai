"use client";

export default function LastSection() {
  return (
    <section className="bg-white px-12 py-20">
      <div className="max-w-4xl mx-auto text-center">
        {/* Main Heading */}
        <h2 
          className="heading"
          style={{
            fontSize: 'var(--font-size-h1)',
            fontWeight: 'var(--font-weight-semibold)',
            lineHeight: 'var(--line-height-tight)',
            color: 'var(--color-text-primary)',
            margin: '0 0 var(--spacing-lg) 0'
          }}
        >
          Build apps from anywhere
        </h2>
        
        {/* Subtitle Paragraph */}
        <p 
          className="paragraph"
          style={{
            fontSize: 'var(--font-size-paragraph)',
            fontWeight: 'var(--font-weight-regular)',
            lineHeight: 'var(--line-height-normal)',
            color: 'var(--color-text-primary)',
            margin: '0 0 var(--spacing-xl) 0',
            maxWidth: '600px',
            marginLeft: 'auto',
            marginRight: 'auto'
          }}
        >
          Call or text your AI number and launch apps in minutes — no laptop required.
        </p>
        
        {/* Waitlist Form */}
        <form className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <input
            type="email"
            placeholder="Enter email address"
            className="w-64 rounded-md border border-gray-300 px-4 py-3 bg-white text-black placeholder:text-black/60 focus:border-black focus:ring-black focus:outline-none focus:ring-1"
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-md bg-black text-white font-semibold hover:opacity-90 transition"
          >
            Join Waitlist
          </button>
        </form>
      </div>
    </section>
  );
}

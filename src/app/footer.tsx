"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white px-12 py-8">
      <div className="max-w-4xl mx-auto text-center">
        <p 
          className="text-gray-600"
          style={{
            fontSize: 'var(--font-size-nav)',
            fontWeight: 'var(--font-weight-regular)',
            color: 'var(--color-text-secondary)'
          }}
        >
          © {currentYear} Call&apos;em AI
        </p>
      </div>
    </footer>
  );
}

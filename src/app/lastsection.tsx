"use client";
import PhoneNumberInput from "./components/PhoneNumberInput";

export default function LastSection() {
  return (
    <section id="waitlist-section" className="bg-white px-12 py-20">
      <div className="max-w-4xl mx-auto text-center">
        {/* Main Heading */}
        <h2
          className="heading"
          style={{
            fontSize: "var(--font-size-h1)",
            fontWeight: "var(--font-weight-semibold)",
            lineHeight: "var(--line-height-tight)",
            color: "var(--color-text-primary)",
            margin: "0 0 var(--spacing-lg) 0",
          }}
        >
          Build apps from anywhere
        </h2>

        {/* Subtitle Paragraph */}
        <p
          className="paragraph"
          style={{
            fontSize: "var(--font-size-paragraph)",
            fontWeight: "var(--font-weight-regular)",
            lineHeight: "var(--line-height-normal)",
            color: "var(--color-text-primary)",
            margin: "0 0 var(--spacing-xl) 0",
            maxWidth: "600px",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          Call or text your AI number and launch apps in minutes — no laptop
          required.
        </p>

        {/* Waitlist Form */}
        <form className="flex flex-col items-center justify-center w-full max-w-lg mx-auto">
          <div className="flex flex-col xl:flex-row w-full gap-4">
            <div className="flex flex-col w-full xl:w-auto xl:flex-1">
              <PhoneNumberInput
                placeholder="Enter phone number"
                className="w-full h-12 sm:h-14"
              />
              <p className="text-sm text-gray-500 mt-2 text-center xl:text-left">
                We&apos;ll text you about the release and waitlist status — no
                spam.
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
      </div>
    </section>
  );
}

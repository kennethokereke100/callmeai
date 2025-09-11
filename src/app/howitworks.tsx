"use client";
import { useState } from "react";
import TwoPhoneDemo from "./components/TwoPhoneDemo";
import DeployDemo from "./components/DeployDemo";

export default function HowItWorks() {
  const [activeTab, setActiveTab] = useState("call");
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  return (
    <section className="bg-white px-6 py-20">
      <div className="flex flex-col xl:flex-row gap-12 max-w-6xl mx-auto">
        {/* Left Column */}
        <div className="w-full xl:w-1/2 flex flex-col items-center xl:items-start text-center xl:text-left">
          <h2 className="text-3xl font-bold text-black mb-4">
            Call or text AI
          </h2>
          
          <p className="text-gray-600 mb-8 max-w-md">
            Add an extra set of hands to your development team. Use AI to build, deploy, and launch apps instantly through simple phone calls or text messages.
          </p>
          
          {/* Tab List */}
          <div className="flex flex-col xl:flex-col gap-4 w-full max-w-md">
            {/* Mobile/Tablet Horizontal Tabs */}
            <div className="xl:hidden flex gap-2 w-full">
              <button
                onClick={() => setActiveTab("call")}
                className={`flex-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  activeTab === "call"
                    ? "bg-black text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                Call AI
              </button>
              
              <button
                onClick={() => setActiveTab("text")}
                className={`flex-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  activeTab === "text"
                    ? "bg-black text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                Text AI
              </button>
              
              <button
                onClick={() => setActiveTab("deploy")}
                className={`flex-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  activeTab === "deploy"
                    ? "bg-black text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                Deploy
              </button>
            </div>

            {/* Desktop Vertical Tabs */}
            <div className="hidden xl:flex flex-col gap-4 w-full">
              <button
                onClick={() => setActiveTab("call")}
                className={`text-left pl-4 border-l-4 transition-colors ${
                  activeTab === "call"
                    ? "border-black text-black font-semibold"
                    : "border-transparent text-gray-500 hover:text-black"
                }`}
              >
                Call AI to build apps
              </button>
              
              <button
                onClick={() => setActiveTab("text")}
                className={`text-left pl-4 border-l-4 transition-colors ${
                  activeTab === "text"
                    ? "border-black text-black font-semibold"
                    : "border-transparent text-gray-500 hover:text-black"
                }`}
              >
                Text AI to build an app
              </button>
              
              <button
                onClick={() => setActiveTab("deploy")}
                className={`text-left pl-4 border-l-4 transition-colors ${
                  activeTab === "deploy"
                    ? "border-black text-black font-semibold"
                    : "border-transparent text-gray-500 hover:text-black"
                }`}
              >
                Deploy instantly
              </button>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="w-full xl:w-1/2 flex flex-col items-center xl:items-start text-center xl:text-left">
          {/* Two Phone Demo - Call & Text */}
          {(activeTab === "text" || activeTab === "call") && (
            <div className="scale-75 -mt-24 flex flex-col items-center xl:items-start">
              <div 
                className="cursor-pointer xl:cursor-default"
                onClick={() => {
                  if (window.innerWidth < 1280) { // xl breakpoint
                    setIsPopupOpen(true);
                  }
                }}
              >
                <TwoPhoneDemo activeTab={activeTab} />
              </div>
              <p className="text-lg text-black mt-4 text-center xl:text-left max-w-md">
                {activeTab === "call"
                  ? "Call AI to build apps with a simple phone call. Just describe what you want, and AI will generate and deploy it for you."
                  : "Text AI using your unique AI phone number to build apps instantly. It's as easy as sending a message."}
              </p>
            </div>
          )}
          
          {/* Deploy Demo */}
          {activeTab === "deploy" && (
            <div className="scale-75 -mt-24 flex flex-col items-center xl:items-start">
              <div 
                className="cursor-pointer xl:cursor-default"
                onClick={() => {
                  if (window.innerWidth < 1280) { // xl breakpoint
                    setIsPopupOpen(true);
                  }
                }}
              >
                <DeployDemo />
              </div>
              <p className="text-lg text-black mt-4 text-center xl:text-left max-w-md">
                Deploy your app directly to iOS, Android, or the web — all from your phone.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Popup Modal for Mobile/Tablet */}
      {isPopupOpen && (
        <div className="xl:hidden fixed inset-0 z-50 flex items-center justify-center bg-black/75">
          {/* Backdrop */}
          <div 
            className="absolute inset-0"
            onClick={() => setIsPopupOpen(false)}
          />
          
          {/* Modal Content */}
          <div className="relative w-full max-w-4xl mx-4 bg-white rounded-xl shadow-xl max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={() => setIsPopupOpen(false)}
              className="absolute top-4 right-4 z-10 w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors"
            >
              <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            {/* Demo Content */}
            <div className="p-6">
              <h3 className="text-2xl font-bold text-black mb-6 text-center">
                {activeTab === "call" 
                  ? "Call AI Demo" 
                  : activeTab === "text" 
                    ? "Text AI Demo" 
                    : "Deploy Demo"
                }
              </h3>
              
              <div className="flex justify-center">
                {(activeTab === "text" || activeTab === "call") ? (
                  <div className="scale-100">
                    <TwoPhoneDemo activeTab={activeTab} />
                  </div>
                ) : (
                  <div className="scale-100">
                    <DeployDemo />
                  </div>
                )}
              </div>
              
              <p className="text-lg text-gray-600 mt-6 text-center max-w-2xl mx-auto">
                {activeTab === "call"
                  ? "Call AI to build apps with a simple phone call. Just describe what you want, and AI will generate and deploy it for you."
                  : activeTab === "text"
                    ? "Text AI using your unique AI phone number to build apps instantly. It's as easy as sending a message."
                    : "Deploy your app directly to iOS, Android, or the web — all from your phone."
                }
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

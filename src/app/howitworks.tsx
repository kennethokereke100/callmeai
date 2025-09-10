"use client";
import { useState } from "react";
import TwoPhoneDemo from "./components/TwoPhoneDemo";
import DeployDemo from "./components/DeployDemo";

export default function HowItWorks() {
  const [activeTab, setActiveTab] = useState("call");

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
          <div className="flex flex-col gap-4 w-full max-w-md">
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

        {/* Right Column */}
        <div className="w-full xl:w-1/2 flex flex-col items-center xl:items-start text-center xl:text-left">
          {/* Two Phone Demo - Call & Text */}
          {(activeTab === "text" || activeTab === "call") && (
            <div className="scale-75 -mt-24 flex flex-col items-center xl:items-start">
              <TwoPhoneDemo activeTab={activeTab} />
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
              <DeployDemo />
              <p className="text-lg text-black mt-4 text-center xl:text-left max-w-md">
                Deploy your app directly to iOS, Android, or the web — all from your phone.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

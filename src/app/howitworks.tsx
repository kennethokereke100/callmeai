"use client";
import { useState } from "react";

export default function HowItWorks() {
  const [activeTab, setActiveTab] = useState("call");

  const videoSrc =
    activeTab === "call"
      ? "/videos/call.mp4"
      : activeTab === "text"
      ? "/videos/text.mp4"
      : "/videos/placeholder.mp4";

  return (
    <section className="bg-white px-12 py-20">
      <div className="flex flex-col md:flex-row gap-12 max-w-7xl mx-auto">
        {/* Left Column */}
        <div className="w-full md:w-1/2">
          <h2 className="text-3xl font-bold text-black mb-4">
            Call or text AI
          </h2>
          
          <p className="text-gray-600 mb-8 max-w-md">
            Add an extra set of hands to your development team. Use AI to build, deploy, and launch apps instantly through simple phone calls or text messages.
          </p>
          
          {/* Tab List */}
          <div className="flex flex-col gap-4">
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
        <div className="w-full md:w-1/2">
          {/* Video Container */}
          <div className="w-full h-[360px] md:h-[420px] rounded-lg overflow-hidden bg-gray-100 shadow-lg">
            <video
              src={videoSrc}
              className="w-full h-full object-cover"
              controls
              poster="/placeholder-video.jpg"
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}

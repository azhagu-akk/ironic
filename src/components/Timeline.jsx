'use client';

import Image from "../assets/Group 5.png";



const timelineEvents = [
  {
    date: "JANUARY 01, 2025",
    title: "Creation of the idea of iconic project",
    monthYear: "JANUARY 01, 2025",
  },
  {
    date: "FEBRUARY 01, 2025",
    title: "Creation of the idea of iconic project",
    monthYear: "FEBRUARY 01, 2025",
  },
  {
    date: "JANUARY 21, 2025",
    title: "Creation of the idea of iconic project",
    monthYear: "JANUARY 21, 2025",
  },
  {
    date: "JANUARY 21, 2025",
    title: "Start of ICO project world-wide",
    monthYear: "JANUARY 21, 2025",
  },
  {
    date: "JANUARY 21, 2025",
    title: "Launch of the tutorial and resource",
    monthYear: "JANUARY 21, 2025",
  },
  {
    date: "JANUARY 21, 2025",
    title: "Launch of crypto converter",
    monthYear: "JANUARY 21, 2025",
  },
  {
    date: "JANUARY 21, 2025",
    title: "Launch of iconic mobile version (iOS)",
    monthYear: "JANUARY 21, 2025",
  },
];

export default function Timeline() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <div className="px-4 sm:px-6 lg:px-12 py-12 lg:py-24">
        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 max-w-7xl mx-auto lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left Section */}
          <div className="flex flex-col justify-center">
            {/* Roadmap Label */}
            <div className="flex items-center gap-2 mb-6">
              <div className="w-1 h-4 bg-cyan-500 rounded-sm"></div>
              <span className="text-xs font-semibold tracking-widest text-gray-400 uppercase">
                Roadmap
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight ">
              Timeline about details funding & development goals.
            </h1>

            {/* 3D Illustration */}
            <div className="">
              <img
                src={Image}
                alt="3D Iconic Project Illustration"
                className="w-full max-w-sm object-contain drop-shadow-2xl"
              />
            </div>
          </div>

          {/* Right Section - Timeline */}
          <div className="relative pt-8 lg:pt-0">
            {/* Vertical Timeline Line */}
            <div className="absolute left-0 lg:left-1/2 top-0 w-1 h-full bg-gradient-to-b from-cyan-500 to-cyan-500 transform lg:-translate-x-1/2"></div>

            {/* Timeline Items */}
            <div className="space-y-12 lg:space-y-16">
              {timelineEvents.map((event, index) => (
                <div key={index} className="relative pl-8 lg:pl-0">
                  {/* Timeline Dot */}
                  <div className="absolute left-0 lg:left-1/2 w-3 h-3 bg-cyan-500 rounded-full transform -translate-x-1.5 lg:-translate-x-1.5 top-2"></div>

                  {/* Content */}
                  <div
                    className={`lg:w-1/2 ${index % 2 === 0 ? "lg:ml-auto lg:pr-8 lg:text-right" : "lg:pr-auto lg:pl-8"}`}
                  >
                    {/* Date Label - Top Right */}
                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                      {event.monthYear}
                    </div>

                    {/* Title */}
                    <h3 className="text-lg lg:text-xl font-semibold text-white leading-tight">
                      {event.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

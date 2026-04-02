"use client";

import Image from "../assets/Teamimage2.png";
import Image3 from "../assets/team-image3.png";
import Image4 from "../assets/Team Image.png";
import bgImage from "../assets/BG Image.png";

import { X } from "lucide-react";
export default function TeamShowcase() {
  const teamMembers = [
    {
      id: 1,
      name: "Javier C. Emerson",
      role: "FOUNDER",
      image: Image,
      socials: ["x", "youtube"],
    },
    {
      id: 2,
      name: "Diego H. Redmond",
      role: "CEO",
      image: Image3,
      socials: ["x", "youtube"],
    },
    {
      id: 3,
      name: "Julian T. Beaumont",
      role: "HEAD ADVISOR",
      image: Image4,
      socials: ["x", "youtube"],
    },
  ];

  const tokens = [
    { name: "#Crypto", value: "+0.830", change: "positive", icon: "🔴" },
    { name: "SecretByte", value: "-$1.310", change: "negative", icon: "⭐" },
    { name: "MystDrikin", value: "+$1.004", change: "positive", icon: "🔵" },
    { name: "PhantomLeiger", value: "+$5.562", change: "positive", icon: "👻" },
    { name: "MystiChain", value: "+$0.723", change: "positive", icon: "🔗" },
    { name: "CipherVault", value: "+$2.812", change: "positive", icon: "🔐" },
    { name: "SecretByte", value: "-$1.310", change: "negative", icon: "🌟" },
      { name: "MYSTERY", value: "+1.004", change: "positive", icon: "🎲" },
    
  ];
  

  return (
    <div className="min-h-screen relative bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center "
        style={{ backgroundImage: `url(${bgImage})` }}
      />
      {/* Background decorative elements */}
      {/* <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gray-800 opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gray-700 opacity-10 rounded-full blur-3xl"></div>
      </div> */}

      <div className="relative z-10 px-6 py-16 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-1 h-1 bg-cyan-500 rounded-full"></div>
            <p className="text-sm text-gray-400 font-medium tracking-wider">
              OUR ADVISORS
            </p>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-2">
            Meet with our avengers
          </h1>
        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 max-w-6xl mx-auto">
          {teamMembers.map((member) => (
            <div key={member.id} className="flex flex-col">
              {/* Image Container */}
              <div className="relative mb-6 rounded-lg overflow-hidden bg-gray-800 aspect-square">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Member Info */}
              <div className="flex flex-col gap-3">
                <p className="text-xs text-gray-500 font-semibold tracking-wider">
                  {member.role}
                </p>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white">
                    {member.name}
                  </h3>
                  <div className="flex gap-2">
                    <button className="w-5 h-5 rounded-full bg-cyan-600 hover:bg-cyan-500 transition-colors flex items-center justify-center">
                      <X size={12} className="text-white" />
                    </button>
                    <button className="w-5 h-5 rounded-full bg-red-600 hover:bg-red-500 transition-colors flex items-center justify-center">
                      {/* <Youtube size={12} className="text-white" /> */}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tokens Section */}
        <div className="overflow-x-auto pb-4 no-scrollbar">
          <div className="flex gap-4 min-w-max">
            {tokens.map((token, index) => (
              <div
                key={index}
                className="
flex items-center gap-8 px-4 py-3 
bg-white/10 backdrop-blur-md 
border border-white/20 
rounded-xl shadow-lg 
whitespace-nowrap
hover:bg-white/20 transition
"
              >
                <span className="text-xl">{token.icon}</span>
                <span className="text-sm text-gray-300 font-medium">
                  {token.name}
                </span>
                <span
                  className={`text-sm font-semibold ${
                    token.change === "positive"
                      ? "text-cyan-400"
                      : "text-red-400"
                  }`}
                >
                  {token.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

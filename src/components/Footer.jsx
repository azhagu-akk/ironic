'use client';

import { useState } from 'react';
import { Apple, Play, Grid3x3, Globe, Send } from 'lucide-react';
import formImage from '../assets/Vector-1.png';
import formImage2 from '../assets/Image.png';
import logo1 from '../assets/Container.png';
import logo2 from '../assets/Container-1.png';
import logo4 from '../assets/Link.png';
export default function Home() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    message: '',
  });

 const handleChange = (e) => {
   const { name, value } = e.target;
   setFormData((prev) => ({ ...prev, [name]: value }));
 };

 const handleSubmit = (e) => {
   e.preventDefault();
   console.log("Form submitted:", formData);
 };

  const faqs = [
    {
      question: "How does blockchain ensure transaction security?",
      answer: "Blockchain uses cryptographic hashing and distributed consensus mechanisms to ensure transaction security. Each transaction is recorded in a block and linked to the blockchain, ensuring data integrity."
    },
    {
      question: "How do you store cryptocurrencies securely?",
      answer: "Store cryptocurrencies in a secure wallet with encrypted private keys. Hardware wallets provide maximum security by keeping keys offline, ensuring your assets are protected."
    },
    {
      question: "How does blockchain ensure transaction security?",
      answer: "Blockchain ensures security through decentralized validation and cryptographic protocols that make tampering virtually impossible."
    },
    {
      question: "How does blockchain ensure transaction security?",
      answer: "Each block contains a unique hash that links to the previous block, creating an immutable chain of records."
    }
  ];

  return (
    <div className="min-h-screen  bg-black text-white overflow-hidden">
      {/* Top border accent */}
      <div className="h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
          {/* Left Section */}
          <div className="pt-8">
            <p className="text-xs font-semibold text-gray-400 mb-6 flex items-center gap-2">
              <span className="text-cyan-500">▸</span> AVAILABLE PLATFORM
            </p>

            <h1 className="text-5xl font-bold mb-6 leading-tight text-balance">
              Our Iconic is available in multi-device
            </h1>

            <p className="text-gray-400 text-sm mb-8 leading-relaxed">
              Try it free for iOS, Android, PC, Web - whatever your flavor,
              we've got you covered.
            </p>

            {/* Platform Icons */}
            <div className="flex gap-4">
              <div className="w-14 h-14 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center hover:border-purple-500 transition cursor-pointer">
                <img src={logo1} alt="apple" className="w-14 h-14" />
                {/* <Apple size={24} className="text-gray-400" /> */}
              </div>
              <div className="w-14 h-14 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center hover:border-purple-500 transition cursor-pointer">
                <img src={logo2} alt="apple" className="w-14 h-14" />

                {/* <Play size={24} className="text-gray-400" /> */}
              </div>
              <div className="w-14 h-14 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center hover:border-purple-500 transition cursor-pointer">
                <img src={logo2} alt="apple" className="w-14 h-14" />

                {/* <Grid3x3 size={24} className="text-gray-400" /> */}
              </div>
              <div className="w-14 h-14 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center hover:border-purple-500 transition cursor-pointer">
                <img src={logo4} alt="apple" className="w-14 h-14" />

                {/* <Globe size={24} className="text-gray-400" /> */}
              </div>
            </div>
          </div>

          {/* Right Section - FAQ */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-gray-950 rounded-lg p-4 hover:bg-gray-900 transition group cursor-pointer"
              >
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-purple-700 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold text-lg">+</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-white mb-2 group-hover:text-purple-400 transition">
                      {faq.question}
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed hidden group-hover:block">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="relative">
          <img
            src={formImage}
            alt="decorative"
            className="absolute top-40 left-10 transform -translate-x-1/2 
               w-44 h-44 object-contain z-20 hidden lg:block"
          />
          <img
            src={formImage2}
            alt="decorative"
            className="absolute bottom-40 -right-32 transform -translate-x-1/2 
               w-44 h-44 object-contain z-20 hidden lg:block"
          />
          {/* Left decorative sphere */}
          <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-40 h-40">
            <div className="w-full h-full rounded-full bg-gradient-to-br from-gray-800 to-black border-2 border-gray-700 shadow-2xl transform hover:scale-110 transition duration-500 flex items-center justify-center">
              <div className="absolute inset-4 rounded-full bg-gradient-to-br from-gray-700 to-black border border-gray-600"></div>
            </div>
          </div>

          {/* Right decorative element */}
          <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-40 h-40">
            <div
              className="w-full h-full bg-gradient-to-br from-gray-800 to-black rounded-3xl border-2 border-gray-700 shadow-2xl transform hover:scale-110 transition duration-500"
              style={{
                clipPath:
                  "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
              }}
            ></div>
          </div>

          {/* Form Container */}
          <div className="bg-gradient-to-br from-purple-600 via-purple-700 to-purple-900 rounded-3xl lg:px-36 lg:py-20 p-12 lg:p-0 relative z-10">
            <p className="text-xs font-semibold text-purple-200 mb-6 flex items-center gap-2">
              <span className="text-purple-300">▸</span> GET IN TOUCH
            </p>

            <h2 className="text-4xl font-bold mb-8 text-white text-balance">
              Ask anything from anywhere!
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                {/* Full Name */}
                <div>
                  <label className="text-sm font-medium text-purple-100 mb-2 block">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Taos"
                    className="w-full px-4 py-3 bg-purple-700 bg-opacity-50 border border-purple-500 border-opacity-30 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:border-purple-400 transition"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="text-sm font-medium text-purple-100 mb-2 block">
                    Email address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@email.com"
                    className="w-full px-4 py-3 bg-purple-700 bg-opacity-50 border border-purple-500 border-opacity-30 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:border-purple-400 transition"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="text-sm font-medium text-purple-100 mb-2 block">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Let us know..."
                  rows={4}
                  className="w-full px-4 py-3 bg-purple-700 bg-opacity-50 border border-purple-500 border-opacity-30 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:border-purple-400 transition resize-none"
                ></textarea>
              </div>

              {/* Submit Button */}
              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  className="px-8 py-3 bg-black hover:bg-gray-900 text-white font-bold rounded-lg transition flex items-center gap-2"
                >
                  <Send size={16} />
                  SUBMIT
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom border accent */}
      {/* <div className="h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent mt-24"></div> */}
    </div>
  );
}

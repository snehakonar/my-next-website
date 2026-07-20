"use client";
import React, { useState } from "react";
// Make sure this import path matches your project structure
import SocialIconsInline from "../../../components/shared/SocialIconsInline"; 

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  
  const [error, setError] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false); // NEW: Tracks the sending state

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setError("");
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); 

    // Validation
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setError("Please fill out all fields before submitting.");
      return; 
    }

    setIsSubmitting(true);

    try {
      // Sending data to Strapi v5
      const response = await fetch("https://cms.lawango.org/api/contact-messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        // Strapi requires the payload to be wrapped in a "data" object
        body: JSON.stringify({ data: formData }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message to CMS.");
      }

      // If successful, show the success overlay!
      setIsSubmitted(true);
      
      // Clear the form
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });

      // Reset the success message after 5 seconds
      setTimeout(() => {
          setIsSubmitted(false);
      }, 5000);

    } catch (err) {
      console.error("Contact Form Error:", err);
      setError("Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact-us" className="w-full flex flex-col md:flex-row min-h-[600px] font-sans">
      
      {/* LEFT SIDE - Black Background */}
      <div className="w-full md:w-1/2 bg-[#90a4ae] text-[#263238] p-10 md:p-20 flex flex-col justify-center items-start md:items-end">
        <div className="w-full max-w-sm flex flex-col items-start">
          
          <h2 className="text-5xl font-normal text-[#263238] mb-2 tracking-wide">
            Contact Us
          </h2>
          <hr className="w-16 border-t-2 border-white mb-10" />

          {/* Contact Details */}
          <div className="flex flex-col gap-6 w-full">
            
            {/* Location */}
            <a href="https://maps.app.goo.gl/2EczFTeDM9n9mEfx5" target="_blank" rel="noopener noreferrer">
            <div className="flex items-center gap-4 hover:opacity-80 transition-opacity cursor-pointer">
              <div className="bg-[#faf9f6] p-2 rounded-full flex items-center justify-center shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <span className="font-normal tracking-wider text-sm md:text-base">Labandhar, Purba Bardhaman, West Bengal</span>
            </div>
            </a>

            {/* Phone */}
            <a href="tel:+919475988525" className="flex items-center gap-4 hover:opacity-80 transition-opacity cursor-pointer">
              <div className="bg-[#faf9f6] p-2 rounded-full flex items-center justify-center shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <span className="font-normal tracking-wider text-sm md:text-base">+91 9475988525</span>
            </a>

            {/* Email */}
            <a href="mailto:contact@lawango.org" className="flex items-center gap-4 hover:opacity-80 transition-opacity cursor-pointer">
              <div className="bg-[#faf9f6] p-2 rounded-full flex items-center justify-center shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </div>
              <span className="font-normal tracking-wider text-sm md:text-base">contact@lawango.org</span>
            </a>

          </div>

          {/* Social Icons */}
          <div className="flex gap-4 mt-[50px] ml-[3.25rem]">
            {/* Facebook */}
            <a href="https://www.facebook.com/LaAnWeAs2021" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="#1877F2">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            {/* Instagram */}
            <a href="https://www.instagram.com/lawa_ngo_2021/" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity ml-[5px]">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24">
                <defs>
                  <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#f09433" />
                    <stop offset="25%" stopColor="#e6683c" />
                    <stop offset="50%" stopColor="#dc2743" />
                    <stop offset="75%" stopColor="#cc2366" />
                    <stop offset="100%" stopColor="#bc1888" />
                  </linearGradient>
                </defs>
                <path fill="url(#ig-grad)" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm3.98-10.405a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z"/>
              </svg>
            </a>
            {/* LinkedIn */}
            <a href="#" className="hover:opacity-80 transition-opacity ml-[5px]">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="#0A66C2">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>

        </div>
      </div>

      {/* RIGHT SIDE - Yellow Background */}
      <div className="w-full md:w-1/2 bg-[#FFF6DE] p-10 md:p-20 flex flex-col justify-center items-center md:items-start relative">
        
        {/* SUCCESS MESSAGE OVERLAY */}
        {isSubmitted && !isSubmitting ? (
            <div className="w-full max-w-lg bg-white p-8 rounded-lg shadow-lg text-center flex flex-col items-center gap-4 animate-in fade-in zoom-in duration-300">
                <div className="bg-green-100 p-4 rounded-full">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-800">Submitted Successfully!</h3>
                <p className="text-gray-600">Thank you for contacting us. We will get back to you shortly.</p>
                <button 
                    onClick={() => setIsSubmitted(false)}
                    className="mt-4 px-6 py-2 bg-[#2e7d32] text-white rounded-full hover:bg-[#1b5e20] transition-colors"
                >
                    Send Another Message
                </button>
            </div>
        ) : (
            /* The Form */
            <form 
              className="w-full max-w-lg flex flex-col gap-4"
              onSubmit={handleSubmit}
            >
              
              {/* Row 1: Name and Email */}
              <div className="flex flex-col md:flex-row gap-4 w-full">
                <input 
                  type="text" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleChange} 
                  placeholder="Name" 
                  className="w-full md:w-1/2 px-5 py-3 rounded-lg text-black bg-white focus:outline-none focus:ring-2 focus:ring-black/20 placeholder:text-gray-400"
                />
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleChange} 
                  placeholder="Email" 
                  className="w-full md:w-1/2 px-5 py-3 rounded-lg text-black bg-white focus:outline-none focus:ring-2 focus:ring-black/20 placeholder:text-gray-400"
                />
              </div>

              {/* Row 2: Subject */}
              <input 
                type="text" 
                name="subject" 
                value={formData.subject} 
                onChange={handleChange} 
                placeholder="Subject" 
                className="w-full px-5 py-3 rounded-lg text-black bg-white focus:outline-none focus:ring-2 focus:ring-black/20 placeholder:text-gray-400"
              />

              {/* Row 3: Message */}
              <textarea 
                name="message" 
                value={formData.message} 
                onChange={handleChange} 
                placeholder="Type your message here..." 
                rows={6}
                className="w-full px-5 py-4 rounded-lg text-black bg-white focus:outline-none focus:ring-2 focus:ring-black/20 placeholder:text-gray-400 resize-none"
              ></textarea>

              {/* ERROR MESSAGE DISPLAY */}
              {error && (
                <div className="text-red-600 bg-red-100 p-3 rounded-md text-sm font-medium border border-red-200">
                    ⚠ {error}
                </div>
              )}

              {/* Row 4: Submit Button */}
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="bg-btn-gradient w-full bg-[#2A3E62] hover:bg-[#2A3E62] text-[#faf9f6] font-normal text-lg py-4 rounded-[1.25rem] transition-colors mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Sending..." : "Submit"}
              </button>

            </form>
        )}

      </div>

    </section>
  );
}
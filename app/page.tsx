/* eslint-disable @next/next/no-img-element */
"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import React, { MouseEvent, useEffect, useState } from "react";

// --- 3D TILT CARD COMPONENT (For Services) ---
const TiltCard = ({
  title,
  price,
  img,
}: {
  title: string;
  price: string;
  img: string;
}) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [15, -15]);
  const rotateY = useTransform(x, [-100, 100], [-15, 15]);

  function handleMouse(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left - rect.width / 2);
    y.set(event.clientY - rect.top - rect.height / 2);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-100 bg-[#111] border border-gray-800 hover:border-[#00F0FF] transition-colors duration-300 overflow-hidden group cursor-pointer rounded-none"
    >
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:opacity-60 transition-opacity duration-500"
        style={{ backgroundImage: `url(${img})` }}
      />
      <div className="absolute inset-0 bg-linear-to-t from-[#0A0A0A] to-transparent" />
      
      <motion.div
        style={{ transform: "translateZ(50px)" }}
        className="absolute bottom-6 left-6 right-6"
      >
        <h3 className="text-3xl font-black text-white uppercase tracking-tighter mb-2">
          {title}
        </h3>
        <p className="text-[#00F0FF] font-bold text-xl">{price}</p>
      </motion.div>
    </motion.div>
  );
};

// --- MAIN PAGE COMPONENT ---
export default function AuraEdgeLanding() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // Linter Error එක මගහරින්න setTimeout එකක් පාවිච්චි කරනවා
    const timeout = setTimeout(() => {
      setIsMounted(true);
    }, 0);
    
    return () => clearTimeout(timeout);
  }, []);

  const handleScroll = (e: React.MouseEvent<HTMLElement>, targetId: string) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  if (!isMounted) {
    return <div className="min-h-screen bg-[#0A0A0A]"></div>;
  }

  return (
    <div suppressHydrationWarning className="min-h-screen bg-[#0A0A0A] text-white selection:bg-[#00F0FF] selection:text-black font-sans overflow-x-hidden">
      
      {/* --- STICKY NAVBAR WITH ANIMATION --- */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 w-full z-50 bg-[#0A0A0A]/90 backdrop-blur-md border-b border-gray-800"
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div 
            className="text-2xl font-black tracking-tighter text-white uppercase cursor-pointer" 
            onClick={(e) => handleScroll(e, 'home')}
          >
            Aura <span className="text-[#00F0FF]">Edge</span>
          </div>
          <div className="hidden md:flex gap-8">
            {["Home", "About", "Services", "Booking"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={(e) => handleScroll(e, item.toLowerCase())}
                className="text-sm font-bold uppercase tracking-widest text-gray-400 hover:text-white relative group transition-colors cursor-pointer"
              >
                {item}
                <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-[#00F0FF] transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>
        </div>
      </motion.nav>

      {/* --- HERO SECTION --- */}
      <section
        id="home"
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40 grayscale-50"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=2072&auto=format&fit=crop')",
          }}
        />
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-[#0A0A0A]/50 to-[#0A0A0A]" />

        <div className="relative z-10 text-center px-4 max-w-5xl mt-20">
          <motion.div
            initial={{ opacity: 0, rotateX: 90, y: 50 }}
            animate={{ opacity: 1, rotateX: 0, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            style={{ perspective: 1000 }}
          >
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter leading-none mb-6">
              Defy <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-[#00F0FF] to-[#B026FF]">
                The Ordinary
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-gray-400 text-lg md:text-2xl font-medium mb-10 tracking-wide uppercase"
          >
            Modern Hair Studio for the Bold.
          </motion.p>

          <motion.a
            href="#booking"
            onClick={(e) => handleScroll(e, 'booking')}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="inline-block bg-[#00F0FF] text-black font-black uppercase tracking-widest px-10 py-5 rounded-none hover:bg-white transition-colors duration-300 transform hover:scale-105 active:scale-95 cursor-pointer"
          >
            Book Your Session
          </motion.a>
        </div>
      </section>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="py-32 px-6 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2"
        >
          <img 
            src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?q=80&w=800&auto=format&fit=crop" 
            alt="Neon Salon Interior" 
            className="w-full h-125 object-cover grayscale hover:grayscale-0 transition-all duration-500 border border-gray-800"
          />
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2"
        >
          <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter mb-6">
            We Set The <br/><span className="text-[#00F0FF]">Standard</span>
          </h2>
          <div className="w-16 h-1 bg-[#00F0FF] mb-8"></div>
          <p className="text-gray-400 text-lg leading-relaxed mb-6">
            AURA EDGE is not your traditional salon. We are a collective of underground stylists, color architects, and hair sculptors. We blend aggressive style with premium luxury to give you a look that demands attention.
          </p>
          <p className="text-gray-400 leading-relaxed font-bold uppercase tracking-widest text-sm">
            Sharp fades. Vivid colors. No compromises.
          </p>
        </motion.div>
      </section>

      {/* --- SERVICES SECTION --- */}
      <section id="services" className="py-32 px-6 max-w-7xl mx-auto bg-[#0A0A0A]">
        <div className="mb-20 text-center md:text-left">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4">
            Our <span className="text-[#00F0FF]">Arsenal</span>
          </h2>
          <div className="w-24 h-1 bg-[#00F0FF] mx-auto md:mx-0"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <TiltCard title="Precision Cut" price="From $45" img="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=800&auto=format&fit=crop" />
          <TiltCard title="Neon Bleach" price="From $120" img="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=800&auto=format&fit=crop" />
          <TiltCard title="Cyberpunk Fade" price="From $60" img="https://images.unsplash.com/photo-1620331311520-246422fd82f9?q=80&w=800&auto=format&fit=crop" />
          <TiltCard title="Shattered Styling" price="From $55" img="https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=800&auto=format&fit=crop" />
          <TiltCard title="Beard Sculpting" price="From $40" img="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=800&auto=format&fit=crop" />
          <TiltCard title="Keratin Armor" price="From $150" img="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop" />
        </div>
      </section>

      {/* --- BOOKING SECTION --- */}
      <section id="booking" className="py-32 px-6 bg-[#111] border-y border-gray-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4">
              Secure a <span className="text-[#00F0FF]">Spot</span>
            </h2>
            <p className="text-gray-400 uppercase tracking-widest text-sm">
              No Walk-ins. Appointment Only.
            </p>
          </div>

          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">First Name</label>
                <input type="text" className="w-full bg-[#0A0A0A] border border-gray-800 text-white px-5 py-4 focus:outline-none focus:border-[#00F0FF] transition-colors rounded-none" placeholder="JOHN" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Last Name</label>
                <input type="text" className="w-full bg-[#0A0A0A] border border-gray-800 text-white px-5 py-4 focus:outline-none focus:border-[#00F0FF] transition-colors rounded-none" placeholder="DOE" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Phone Number</label>
                <input type="tel" className="w-full bg-[#0A0A0A] border border-gray-800 text-white px-5 py-4 focus:outline-none focus:border-[#00F0FF] transition-colors rounded-none" placeholder="+1 (555) 000-0000" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Select Service</label>
                <select className="w-full bg-[#0A0A0A] border border-gray-800 text-white px-5 py-4 focus:outline-none focus:border-[#00F0FF] transition-colors rounded-none appearance-none">
                  <option>Precision Cut</option>
                  <option>Neon Bleach</option>
                  <option>Cyberpunk Fade</option>
                  <option>Shattered Styling</option>
                  <option>Beard Sculpting</option>
                  <option>Keratin Armor</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Date</label>
                <input type="date" className="w-full bg-[#0A0A0A] border border-gray-800 text-white px-5 py-4 focus:outline-none focus:border-[#00F0FF] transition-colors rounded-none custom-calendar-icon" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Time</label>
                <input type="time" className="w-full bg-[#0A0A0A] border border-gray-800 text-white px-5 py-4 focus:outline-none focus:border-[#00F0FF] transition-colors rounded-none custom-time-icon" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Special Message / Style Details</label>
              <textarea rows={4} className="w-full bg-[#0A0A0A] border border-gray-800 text-white px-5 py-4 focus:outline-none focus:border-[#00F0FF] transition-colors rounded-none resize-none" placeholder="Tell us about the look you want..."></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-white text-black font-black uppercase tracking-widest px-10 py-5 mt-4 hover:bg-[#00F0FF] transition-colors duration-300 rounded-none"
            >
              Confirm Appointment
            </button>
          </form>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-[#0A0A0A] pt-20 pb-10 border-t border-gray-900">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
          <div>
            <div className="text-3xl font-black tracking-tighter text-white uppercase mb-4">
              Aura <span className="text-[#00F0FF]">Edge</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              The premier destination for bold, uncompromising style. Redefining the modern studio experience.
            </p>
          </div>

          <div>
            <h4 className="text-white font-black uppercase tracking-widest mb-4">Hours</h4>
            <ul className="text-gray-500 text-sm space-y-2">
              <li className="flex justify-between w-48"><span>MON - FRI</span> <span>10AM - 9PM</span></li>
              <li className="flex justify-between w-48"><span>SATURDAY</span> <span>9AM - 10PM</span></li>
              <li className="flex justify-between w-48"><span>SUNDAY</span> <span className="text-[#B026FF]">CLOSED</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black uppercase tracking-widest mb-4">Location</h4>
            <p className="text-gray-500 text-sm mb-4">
              777 Neon Boulevard,<br />
              Cyber District, NY 10001
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 border border-gray-800 flex items-center justify-center hover:bg-[#00F0FF] hover:text-black transition-colors cursor-pointer text-gray-400">IN</div>
              <div className="w-10 h-10 border border-gray-800 flex items-center justify-center hover:bg-[#00F0FF] hover:text-black transition-colors cursor-pointer text-gray-400">FB</div>
              <div className="w-10 h-10 border border-gray-800 flex items-center justify-center hover:bg-[#00F0FF] hover:text-black transition-colors cursor-pointer text-gray-400">TW</div>
            </div>
          </div>
        </div>

        <div className="text-center border-t border-gray-900 pt-8">
          <p className="text-gray-600 text-xs font-bold uppercase tracking-widest">
            © {new Date().getFullYear()} AURA EDGE STUDIO. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{__html: `
        ::-webkit-calendar-picker-indicator {
          filter: invert(1);
          cursor: pointer;
        }
      `}} />
    </div>
  );
}
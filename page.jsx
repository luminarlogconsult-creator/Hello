"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Send, Linkedin, Instagram, Twitter, ArrowUp } from "lucide-react";

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main className="min-h-screen text-white relative font-sans">
      {/* Header */}
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? "bg-blue-950/80 backdrop-blur-lg" : "bg-transparent"}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
          <div className="flex items-center space-x-3">
            <img src="/assets/images/luminar-logo.jpg" alt="Luminar Logo" className="h-10 w-10 rounded-full object-cover" />
            <span className="font-semibold text-lg">Luminar Logistics & Consulting</span>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            {["Home","Services","Portfolio","Blog","Contact"].map((l) => (
              <a key={l} href="#" className="hover:text-luminar-gold transition-colors">{l}</a>
            ))}
            <button onClick={() => setChatOpen(true)} className="bg-luminar-gold text-black font-semibold px-4 py-2 rounded-xl shadow-md">Book Consultation</button>
          </nav>

          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-10 }} className="md:hidden bg-blue-950/95 backdrop-blur-lg">
              <div className="flex flex-col items-center space-y-4 py-6">
                {["Home","Services","Portfolio","Blog","Contact"].map((l)=> (
                  <a key={l} href="#" className="hover:text-luminar-gold">{l}</a>
                ))}
                <button onClick={() => { setChatOpen(true); setMenuOpen(false); }} className="bg-luminar-gold text-black font-semibold px-4 py-2 rounded-xl shadow-md">Book Consultation</button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Hero with background image + dark elegant overlay */}
      <section className="relative h-[70vh] flex items-center">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1508873535684-277a3cbcc4a8?auto=format&fit=crop&w=1600&q=80" alt="City skyline" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/45 to-black/40"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center px-6 py-20">
          <motion.h1 initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.8 }} className="text-4xl md:text-6xl font-bold mb-4">
            Shaping Tomorrow's Logistics, Real Estate, and Business Excellence
          </motion.h1>
          <p className="text-gray-300 mb-8 text-lg">Strategy-driven logistics, inspired building design, and trusted consulting for ambitious organisations.</p>
          <div className="flex justify-center gap-4">
            <button onClick={() => setChatOpen(true)} className="btn-gold">Get a Quote</button>
            <a href="#services" className="btn-outline">Explore Services</a>
          </div>
        </div>
      </section>

      {/* Services Catalog */}
      <section id="services" className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6 py-16">
        {[
          {
            title: "Logistics & Operations Consulting",
            tagline: "Efficiency. Strategy. Precision.",
            price: "Starting at $5,000 / project",
            highlights: ["Supply chain optimization","Process automation","Operations performance audit"],
            image: "https://images.unsplash.com/photo-1505196298139-8cfce5f36e87?auto=format&fit=crop&w=1200&q=80"
          },
          {
            title: "Building Design & Real Estate",
            tagline: "Vision. Design. Legacy.",
            price: "Starting at $10,000 / project",
            highlights: ["Architectural concept design","Property development consulting","Sustainable planning"],
            image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1200&q=80"
          },
          {
            title: "General Business Consulting",
            tagline: "Insight. Strategy. Growth.",
            price: "Starting at $3,500 / engagement",
            highlights: ["Business strategy advisory","Project management consulting","Leadership coaching"],
            image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80"
          }
        ].map((s, i) => (
          <motion.article key={i} whileHover={{ scale:1.03 }} className="rounded-2xl overflow-hidden shadow-xl border border-white/10 bg-white/5">
            <div className="h-40 bg-cover bg-center" style={{ backgroundImage: `url(${s.image})` }}></div>
            <div className="p-6">
              <h3 className="text-2xl font-semibold text-luminar-gold mb-1">{s.title}</h3>
              <p className="italic text-gray-300 mb-3">{s.tagline}</p>
              <ul className="text-gray-300 mb-4 list-disc list-inside">
                {s.highlights.map((h, idx) => <li key={idx}>{h}</li>)}
              </ul>
              <div className="flex items-center justify-between">
                <span className="text-amber-300 font-semibold">{s.price}</span>
                <button onClick={() => setChatOpen(true)} className="bg-luminar-gold text-black px-4 py-2 rounded-lg">Book Consultation</button>
              </div>
            </div>
          </motion.article>
        ))}
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-blue-950 via-emerald-900 to-indigo-900 py-10 px-6 mt-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <div className="flex items-center justify-center md:justify-start space-x-3 mb-4">
              <img src="/assets/images/luminar-logo.jpg" alt="Luminar Logo" className="h-10 w-10 rounded-full object-cover" />
              <span className="font-semibold text-lg">Luminar Logistics & Consulting</span>
            </div>
            <p className="text-gray-300 italic">“Transforming Ideas into Impact.”</p>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#home" className="hover:text-luminar-gold">Home</a></li>
              <li><a href="#services" className="hover:text-luminar-gold">Services</a></li>
              <li><a href="#portfolio" className="hover:text-luminar-gold">Portfolio</a></li>
              <li><a href="#contact" className="hover:text-luminar-gold">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Connect</h4>
            <p className="text-gray-300 mb-4">luminarlogconsult@gmail.com</p>
            <div className="flex justify-center md:justify-start space-x-4 text-gray-300">
              <Linkedin className="hover:text-luminar-gold cursor-pointer" />
              <Instagram className="hover:text-luminar-gold cursor-pointer" />
              <Twitter className="hover:text-luminar-gold cursor-pointer" />
            </div>
          </div>
        </div>

        <div className="text-center text-gray-400 mt-10 text-sm">
          <p>© 2025 Luminar Logistics & Consulting. All rights reserved.</p>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="mt-2 flex items-center justify-center mx-auto hover:text-luminar-gold">
            <ArrowUp className="h-4 w-4 mr-1" /> Back to Top
          </button>
        </div>
      </footer>

      {/* Floating Chat Bubble */}
      <div>
        <button onClick={() => setChatOpen(!chatOpen)} className="fixed bottom-6 right-6 bg-luminar-gold hover:bg-amber-400 text-black rounded-full p-4 shadow-xl z-50">
          {chatOpen ? <X /> : <Send />}
        </button>

        <AnimatePresence>
          {chatOpen && (
            <motion.div initial={{ opacity:0, y:40 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:40 }} className="fixed bottom-20 right-6 w-80 h-96 p-4 z-50 chat-container text-gray-100 flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h4 className="font-semibold text-luminar-gold">Luminar AI Assistant</h4>
                  <p className="text-xs text-gray-300">Ask about services, pricing, or book a call.</p>
                </div>
                <button onClick={() => setChatOpen(false)}><X /></button>
              </div>

              <div className="flex-1 overflow-y-auto text-sm space-y-3 p-2">
                <div className="bg-gray-800 text-luminar-gold p-3 rounded-lg max-w-[80%]">Hello — I’m the Luminar Smart Advisor. How can I help you today?</div>
              </div>

              <div className="flex space-x-2 mt-2">
                <input type="text" placeholder="Type your message..." className="flex-1 bg-transparent border border-white/30 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-luminar-gold" />
                <button className="bg-luminar-gold text-black px-3 py-2 rounded-lg"><Send className="h-4 w-4" /></button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}

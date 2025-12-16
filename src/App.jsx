import React from "react"
import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Technologies from "./components/Technologies"
import Experience from "./components/Experience"
import Projects from "./components/Projects"
import Contact from "./components/Contact"

const App = () => {
  return (
    <div className="overflow-x-hidden text-neutral-300 antialiased selection:bg-cyan-300 selection:text-cyan-900">
      <Navbar />

      {/* Background with shooting stars and meteors */}
      <div className="fixed top-0 -z-10 h-full w-full overflow-hidden">
        {/* Main radial gradient background */}
        <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 
          [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]">
        </div>
        
        {/* Shooting Stars Container */}
        <div className="absolute inset-0">
          {/* Small Shooting Stars */}
          {[...Array(5)].map((_, i) => (
            <div
              key={`shooting-star-${i}`}
              className="absolute h-[1px] w-[100px] bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animation: `shootingStar ${3 + Math.random() * 5}s linear infinite ${Math.random() * 5}s`,
                transform: `rotate(${Math.random() * 360}deg)`,
              }}
            />
          ))}
        </div>
        
        {/* Twinkling Stars Background */}
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <div
              key={`star-${i}`}
              className="absolute h-[1px] w-[1px] rounded-full bg-white"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite ${Math.random() * 5}s`,
                boxShadow: `0 0 ${2 + Math.random() * 3}px white`,
              }}
            />
          ))}
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes shootingStar {
          0% {
            transform: rotate(var(--rotation, 45deg)) translateX(0);
            opacity: 1;
          }
          70% {
            opacity: 1;
          }
          100% {
            transform: rotate(var(--rotation, 45deg)) translateX(1000px);
            opacity: 0;
          }
        }
        
        @keyframes meteor {
          0% {
            transform: rotate(var(--rotation, 45deg)) translateX(0) translateY(0);
            opacity: 1;
          }
          100% {
            transform: rotate(var(--rotation, 45deg)) translateX(500px) translateY(500px);
            opacity: 0;
          }
        }
        
        @keyframes twinkle {
          0%, 100% {
            opacity: 0.2;
            transform: scale(0.8);
          }
          50% {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>

      {/* Content */}
      <div className="container mx-auto px-8">
        <section id="hero" className="scroll-mt-24">
          <Hero />
        </section>
        <section id="about" className="scroll-mt-24">
          <About />
        </section>
        <section id="experience" className="scroll-mt-24">
          <Experience />
        </section>
        <section id="projects" className="scroll-mt-24">
          <Projects />
        </section>
        <section id="technologies" className="scroll-mt-24">
          <Technologies />
        </section>
        <section id="contact" className="scroll-mt-24">
          <Contact />
        </section>
      </div>
    </div>
  )
}

export default App
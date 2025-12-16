import { useState } from "react"
import logo from "../assets/kevinRushLogo.png"
import { FaLinkedin } from "react-icons/fa"
import { FaGithub } from "react-icons/fa"
import { FaXTwitter } from "react-icons/fa6"
import { FaInstagram } from "react-icons/fa"
import { FaFileDownload } from "react-icons/fa"
import Hero from "./Hero"
import About from "./About"
import Technologies from "./Technologies"
import Experiences from "./Experience"
import Projects from "./Projects"
import Contact from "./Contact"

import { Link } from "react-router-dom"

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navLinks = [
  { name: "Home", id: "hero" },
  { name: "About", id: "about" },
  { name: "Experience", id: "experience" },
  { name: "Projects", id: "projects" },
  { name: "Technologies", id: "technologies" },
  { name: "Contact", id: "contact" },
]
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <>
      <nav className="w-full fixed flex z-30 items-center justify-between border-b border-purple-900 shadow-[0_4px_200px_-2px_rgba(76,29,149,1)] backdrop-blur-sm px-4 sm:px-8 py-4">
        {/* Left: Logo */}
        <div
  className="cursor-pointer flex flex-shrink-0 items-center"
  onClick={() => {
    document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" })
  }}
>
  <span className="mx-2 font-bold transition-all duration-300 hover:scale-105 text-xl lg:text-4xl">
    H
    <span className="bg-gradient-to-r from-purple-600 to-purple-200 bg-clip-text text-transparent hover:from-purple-500 hover:to-pink-500">
      k.
    </span>
  </span>
</div>

        {/* Center: Navigation Links (Desktop) */}
        <div className="hidden md:flex items-center justify-center gap-4 lg:gap-8 absolute left-1/2 transform -translate-x-1/2">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={`#${link.id}`}
              className="text-sm lg:text-base font-medium text-purple-200 hover:text-white transition-all duration-300 relative group"
            >
              {link.name}
              {/* Hover underline effect */}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Right: Resume Button (Desktop/Tablet) */}
        <div className="hidden md:flex items-center">
          <a
            href="/resume.pdf" // Replace with your actual resume file path
            // download="HemantKumar_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 px-7 py-2 rounded-full bg-gradient-to-r from-purple-900 to-purple-300 hover:from-purple-700 hover:to-purple-900 text-white font-medium text-sm lg:text-base transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-900/30 group"
          >
            <FaFileDownload className="transition-transform duration-300 group-hover:scale-110" />
            Resume
            
          </a>
        </div>

        {/* Mobile Menu Button & Social Icons */}
        <div className="md:hidden flex items-center gap-4">
          {/* Social icons on mobile */}
          <div className="flex items-center gap-3 text-lg">
            <a href="https://www.linkedin.com/in/he-k/" target="_blank" rel="noopener noreferrer">
              <FaLinkedin className="cursor-pointer transition-all duration-300 hover:scale-125 hover:text-purple-400" />
            </a>
            <a href="https://github.com/hemantpachar12" target="_blank" rel="noopener noreferrer">
              <FaGithub className="cursor-pointer transition-all duration-300 hover:scale-125 hover:text-purple-400" />
            </a>
          </div>
          
          <button 
            onClick={toggleMenu}
            className="text-purple-200 hover:text-white transition-colors duration-300 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-20 md:hidden">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={closeMenu}
          ></div>
          
          {/* Menu Panel */}
          <div className="absolute top-0 right-0 h-full w-3/4 max-w-sm bg-gradient-to-b from-gray-900 to-purple-900/90 shadow-2xl p-6 pt-20 transform transition-transform duration-300">
            {/* Menu Links */}
            <div className="flex flex-col space-y-8">
              {navLinks.map((link, index) => (
                <a
                  key={index}
                  href={`#${link.id}`}
                  onClick={closeMenu}
                  className="text-xl font-medium text-purple-200 hover:text-white transition-all duration-300 relative group py-2"
                >
                  <span className="flex items-center">
                    {/* Animated dot */}
                    <span className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    {link.name}
                  </span>
                  {/* Bottom border effect */}
                  <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
              
              {/* Resume Button in Mobile Menu */}
              <div className="pt-4">
                <a
                  href="/resume.pdf"
                  // download="YourName_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-700 hover:to-purple-900 text-white font-medium text-base transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-900/30 group"
                >
                  <FaFileDownload className="transition-transform duration-300 group-hover:scale-110" />
                  Resume
                </a>
              </div>
            </div>

            {/* Social Icons in Mobile Menu */}
            <div className="absolute bottom-10 left-6 right-6">
              <div className="border-t border-purple-800 pt-6">
                <p className="text-purple-300 text-sm mb-4">Connect with me</p>
                <div className="flex items-center justify-center gap-6 text-2xl">
                  <a href="https://www.linkedin.com/in/he-k/" target="_blank" rel="noopener noreferrer">
                    <FaLinkedin className="cursor-pointer transition-all duration-300 hover:scale-125 hover:text-purple-400" />
                  </a>
                  <a href="https://github.com/hemantpachar12" target="_blank" rel="noopener noreferrer">
                    <FaGithub className="cursor-pointer transition-all duration-300 hover:scale-125 hover:text-purple-400" />
                  </a>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                    <FaXTwitter className="cursor-pointer transition-all duration-300 hover:scale-125 hover:text-purple-400" />
                  </a>
                  <a href="https://www.instagram.com/hemant.pachar/" target="_blank" rel="noopener noreferrer">
                    <FaInstagram className="cursor-pointer transition-all duration-300 hover:scale-125 hover:text-purple-400" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Navbar
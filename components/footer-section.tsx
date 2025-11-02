"use client"

import { Twitter, Github, Linkedin } from "lucide-react"

export function FooterSection() {
  return (
    <footer className="w-full bg-background text-black px-6 md:px-12 py-12 ">
      <div className="flex flex-col md:flex-row justify-between items-start gap-12 max-w-7xl mx-auto">
        
        {/* Left Section: Logo, Description, Social Links */}
        <div className="flex flex-col justify-start items-start gap-6">
          <div className="flex gap-3 items-center">
            <div className="text-2xl font-bold text-blue-500">LexiAI</div>
          </div>
          <p className="text-gray-400 text-sm max-w-xs leading-relaxed">
            Empowering Nigerians with instant, affordable, and reliable legal guidance — anytime, anywhere.
          </p>
          <div className="flex justify-start items-center gap-4">
            <a href="#" aria-label="Twitter" className="hover:text-blue-500 transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" aria-label="GitHub" className="hover:text-blue-500 transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="#" aria-label="LinkedIn" className="hover:text-blue-500 transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Right Section: Quick Links */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-10 w-full md:w-auto">
          <div className="flex flex-col gap-3">
            <h3 className="text-gray-400 text-sm font-semibold uppercase tracking-wide">Platform</h3>
            <div className="flex flex-col gap-2 text-sm">
              <a href="#" className="hover:text-blue-400 transition-colors">Features</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Pricing</a>
              <a href="#" className="hover:text-blue-400 transition-colors">AI Legal Chat</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Anonymous Reports</a>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-gray-400 text-sm font-semibold uppercase tracking-wide">Company</h3>
            <div className="flex flex-col gap-2 text-sm">
              <a href="#" className="hover:text-blue-400 transition-colors">About Us</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Our Mission</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Careers</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Contact</a>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-gray-400 text-sm font-semibold uppercase tracking-wide">Resources</h3>
            <div className="flex flex-col gap-2 text-sm">
              <a href="#" className="hover:text-blue-400 transition-colors">Legal Education</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Community Forum</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Support</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Terms & Privacy</a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className=" mt-12 pt-6 text-center text-gray-500 text-xs">
        © {new Date().getFullYear()} LexiAI. All rights reserved.
      </div>
    </footer>
  )
}

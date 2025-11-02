"use client"

import { Button } from "@/components/ui/button"
import { Header } from "./header"
import Link from "next/link"
import { Scale } from "lucide-react"

export function HeroSection() {
  return (
    <div className="w-full px-6 sm:px-10 lg:px-16 my-6 sm:my-10">
      <section
        className="relative flex flex-col items-center justify-center text-center w-full 
          min-h-[90vh] sm:min-h-[100vh] overflow-hidden rounded-3xl 
          bg-black text-white shadow-[0_0_50px_rgba(0,0,0,0.4)]"
      >
        {/* Background Layer */}
        <div
          className="absolute inset-0 z-0 rounded-3xl"
          style={{
            backgroundImage: `
              linear-gradient(to bottom right, rgba(0,0,0,0.9), rgba(15,15,15,0.85)),
              url('/placeholder.svg?height=1080&width=1920')
            `,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-0 rounded-3xl" />

        {/* Subtle Legal Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none rounded-3xl">
          <svg width="100%" height="100%" viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <pattern id="legal-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <Scale className="w-4 h-4 text-current opacity-15" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#legal-pattern)" />
          </svg>
        </div>

        {/* Header fixed at top */}
        <div className="absolute top-0 left-0 right-0 z-20">
          <Header />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto mt-32 sm:mt-40 md:mt-48 space-y-6 sm:space-y-8 px-4">
          {/* Logo and Icon */}
          <div className="flex items-center justify-center mb-4 sm:mb-6">
            <Scale className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-blue-500 mr-3" />
            <span className="text-blue-500 font-semibold text-lg sm:text-xl md:text-2xl">LexiAI</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-4xl md:text-7xl lg:text-7xl font-extrabold leading-tight">
            Justice at Your Fingertips with{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              LexiAI
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Get instant, accurate legal help in Nigeria. Ask questions in plain English, report incidents anonymously,
            and access justice when lawyers are expensive, slow, or unavailable.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 sm:mt-10">
            <Link href="#">
              <Button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-semibold text-base shadow-lg transition-all duration-300 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)]">
                Start Free Legal Chat
              </Button>
            </Link>
            <Link href="#features">
              <Button
                variant="outline"
                className="w-full sm:w-auto border-2 border-blue-400 text-blue-400 hover:bg-blue-900/30 px-8 py-4 rounded-full font-semibold text-base transition-all duration-300"
              >
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

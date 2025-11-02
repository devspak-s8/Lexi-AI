"use client"

import { motion } from "framer-motion"
import Image from "next/image"

interface Testimonial {
  quote: string
  name: string
  company: string
  avatar: string
  highlight?: boolean
}

const testimonials: Testimonial[] = [
  {
    quote:
      "LexiAI helped me understand my rights when I was wrongfully detained. The anonymous reporting feature gave me the courage to file a complaint, and the AI guided me through every step of the process.",
    name: "Adunni Okafor",
    company: "Lagos State",
    avatar: "/assets/avatars/adunni-okafor.jpg",
    highlight: true,
  },
  {
    quote:
      "As a small business owner, I couldn't afford a lawyer for contract reviews. LexiAI helped me understand complex terms and even generated proper agreements.",
    name: "Emeka Nwosu",
    company: "Entrepreneur, Abuja",
    avatar: "/assets/avatars/emeka-nwosu.jpg",
  },
  {
    quote:
      "The workplace harassment reporting feature saved my career. I could document everything anonymously while LexiAI helped me understand my legal options.",
    name: "Fatima Abdullahi",
    company: "Civil Servant, Kano",
    avatar: "/assets/avatars/fatima-abdullahi.jpg",
  },
  {
    quote:
      "LexiAI's officer identification feature helped me identify the officers involved in my case. The evidence management system made building my case much easier.",
    name: "Chidi Okwu",
    company: "Student, Port Harcourt",
    avatar: "/assets/avatars/chidi-okwu.jpg",
  },
  {
    quote:
      "I can ask legal questions in Yoruba and get clear answers. Finally, a legal service that speaks my language and understands Nigerian law.",
    name: "Bukola Adebayo",
    company: "Teacher, Ibadan",
    avatar: "/assets/avatars/bukola-adebayo.jpg",
  },
  {
    quote:
      "The document generation feature helped me prepare my court filings properly. LexiAI made legal procedures accessible even without a law degree.",
    name: "Ibrahim Musa",
    company: "Farmer, Kaduna",
    avatar: "/assets/avatars/ibrahim-musa.jpg",
  },
  {
    quote:
      "LexiAI connected me with qualified lawyers in my area when my case became complex. The AI had already prepared my documents and case summary, making the consultation efficient and affordable.",
    name: "Grace Eze",
    company: "Nurse, Enugu",
    avatar: "/assets/avatars/grace-eze.jpg",
    highlight: true,
  },
]

interface TestimonialCardProps extends Testimonial {
  index: number
}

const TestimonialCard = ({ quote, name, company, avatar, highlight, index }: TestimonialCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
        delay: index * 0.1,
      }}
      viewport={{ once: true }}
      whileHover={{ y: -12, scale: 1.02, transition: { duration: 0.3 } }}
      className={`group relative rounded-3xl p-6 md:p-10 backdrop-blur-sm border transition-all duration-500
        ${
          highlight
            ? "lg:col-span-2 bg-gradient-to-br from-blue-600/25 via-cyan-500/15 to-blue-400/10 border-blue-500/50 shadow-[0_0_50px_rgba(37,99,235,0.2)]"
            : "bg-zinc-900/70 border-zinc-800 hover:border-blue-500/60"
        }
        hover:shadow-[0_0_60px_rgba(37,99,235,0.3)] overflow-hidden`}
    >
      {/* Gradient hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Decorative glow */}
      <div className="absolute -top-12 -right-12 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-cyan-400/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />

      {/* Quotation mark */}
      <div
        className={`absolute ${
          highlight ? "top-8 right-8 text-8xl" : "top-6 right-6 text-6xl"
        } text-blue-500/15 font-serif leading-none group-hover:text-blue-400/25 transition-colors duration-500`}
      >
        "
      </div>

      {/* Text Content */}
      <div className="relative z-10">
        <p
          className={`text-gray-300 ${
            highlight ? "text-lg md:text-xl" : "text-base md:text-lg"
          } leading-relaxed italic mb-8 font-light`}
        >
          “{quote}”
        </p>

        {/* Author Info */}
        <div className="flex items-center gap-4 pt-6 border-t border-zinc-800/50 group-hover:border-blue-500/30 transition-colors duration-500">
          <div className="relative w-14 h-14 md:w-16 md:h-16 shrink-0">
            <Image
              src={avatar}
              alt={name}
              fill
              className="rounded-full object-cover ring-2 ring-blue-500/40 group-hover:ring-4 group-hover:ring-blue-500/60 transition-all duration-300 group-hover:scale-110"
            />
          </div>
          <div>
            <p
              className={`text-white font-semibold ${
                highlight ? "text-lg md:text-xl" : "text-base md:text-lg"
              } tracking-tight`}
            >
              {name}
            </p>
            <p
              className={`text-gray-400 ${
                highlight ? "text-sm md:text-base" : "text-xs md:text-sm"
              }`}
            >
              {company}
            </p>
          </div>
        </div>
      </div>

      {/* Highlight Badge */}
      {highlight && (
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="absolute top-6 left-6 px-3 py-1.5 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full text-xs font-semibold text-white shadow-lg"
        >
          Featured Story
        </motion.div>
      )}
    </motion.div>
  )
}

export function TestimonialGridSection() {
  return (
    <section className="w-full bg-gradient-to-b from-background via-background to-card/30 px-6 md:px-12 py-20 md:py-32 overflow-hidden">
       {/* Background gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16 md:mb-20"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="inline-block mb-4 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20"
          >
            <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">
              Real Stories
            </span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
              Stories of Justice
            </span>
          </h2>

          <p className="text-gray-400 text-lg md:text-xl leading-relaxed">
            See how Nigerians are using{" "}
            <span className="text-blue-400 font-semibold">LexiAI</span> to understand their rights,
            access justice, and protect themselves with AI-powered legal guidance.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 auto-rows-auto">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16 md:mt-20"
        >
          <p className="text-gray-400 text-lg mb-6">
            Join thousands of Nigerians accessing justice through AI
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-semibold rounded-xl shadow-lg hover:shadow-[0_0_30px_rgba(37,99,235,0.4)] transition-all duration-300"
          >
            Start Your Journey to Justice
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

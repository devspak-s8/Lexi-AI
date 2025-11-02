"use client"

import type React from "react"
import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqData = [
  {
    question: "What is LexiAI and how can it help me with legal issues?",
    answer:
      "LexiAI is an AI-powered legal assistant designed specifically for Nigeria. It provides instant legal guidance, helps you understand your rights, assists with document preparation, and offers anonymous reporting for incidents like police brutality or workplace harassment. It's perfect when you need quick legal help but can't access or afford a lawyer immediately.",
  },
  {
    question: "Can I report police brutality or harassment anonymously?",
    answer:
      "Yes! LexiAI offers completely anonymous case reporting for police brutality, unlawful detention, sexual harassment, and workplace abuse. Our AI guides you through capturing evidence, preparing case files, and can even help identify officers through badge IDs or facial recognition from public records.",
  },
  {
    question: "Is the legal advice accurate for Nigerian law?",
    answer:
      "Absolutely. LexiAI is specifically trained on Nigerian legal frameworks, including federal laws, state regulations, and local ordinances. Our AI provides step-by-step guidance tailored to Nigerian legal procedures, though we always recommend consulting with a qualified lawyer for complex cases.",
  },
  {
    question: "What languages does LexiAI support?",
    answer:
      "LexiAI works in plain English and major Nigerian local languages including Hausa, Yoruba, and Igbo. You can ask legal questions in your preferred language and receive clear, understandable answers without legal jargon.",
  },
  {
    question: "How does the officer identification feature work?",
    answer:
      "When you report an incident, LexiAI automatically detects your location and fetches a list of on-duty officers in that area at the time of the incident. You can match officers by badge ID or upload photos for facial recognition against public police records, helping build stronger cases.",
  },
  {
    question: "Is my information secure and private?",
    answer:
      "Your privacy is our top priority. All conversations are encrypted, anonymous reporting requires no personal information, and we never share your data with third parties. You can access legal help without fear of retaliation or exposure.",
  },
  {
    question: "Can LexiAI help me prepare legal documents?",
    answer:
      "Yes! LexiAI can generate various legal documents including affidavits, complaint letters, contract templates, and court filings. All documents are formatted according to Nigerian legal standards and can be customized for your specific situation.",
  },
  {
    question: "What if I need to speak with a real lawyer?",
    answer:
      "LexiAI includes a lawyer referral system that connects you with qualified legal professionals in your area. We can also help prepare your case summary and questions before your consultation, making the most of your time with a lawyer.",
  },
]

interface FAQItemProps {
  question: string
  answer: string
  isOpen: boolean
  onToggle: () => void
}

const FAQItem = ({ question, answer, isOpen, onToggle }: FAQItemProps) => {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    onToggle()
  }
  return (
    <div
      className={`w-full bg-[rgba(231,236,235,0.08)] shadow-[0px_2px_4px_rgba(0,0,0,0.16)] overflow-hidden rounded-[10px] outline outline-1 outline-border outline-offset-[-1px] transition-all duration-500 ease-out cursor-pointer hover:shadow-lg`}
      onClick={handleClick}
    >
      <div className="w-full px-4 sm:px-5 py-4 sm:py-[18px] pr-3 sm:pr-4 flex justify-between items-center gap-3 sm:gap-5 text-left transition-all duration-300 ease-out">
        <div className="flex-1 text-foreground text-sm sm:text-base font-medium leading-5 sm:leading-6 break-words">
          {question}
        </div>
        <div className="flex justify-center items-center flex-shrink-0">
          <ChevronDown
            className={`w-5 h-5 sm:w-6 sm:h-6 text-muted-foreground-dark transition-all duration-500 ease-out ${isOpen ? "rotate-180 scale-110" : "rotate-0 scale-100"}`}
          />
        </div>
      </div>
      <div
        className={`overflow-hidden transition-all duration-500 ease-out ${isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}
        style={{
          transitionProperty: "max-height, opacity, padding",
          transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        <div
          className={`px-4 sm:px-5 transition-all duration-500 ease-out ${isOpen ? "pb-4 sm:pb-[18px] pt-2 translate-y-0" : "pb-0 pt-0 -translate-y-2"}`}
        >
          <div className="text-foreground/80 text-sm font-normal leading-5 sm:leading-6 break-words">{answer}</div>
        </div>
      </div>
    </div>
  )
}

export function FAQSection() {
  const [openItems, setOpenItems] = useState<Set<number>>(new Set())
  const toggleItem = (index: number) => {
    const newOpenItems = new Set(openItems)
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index)
    } else {
      newOpenItems.add(index)
    }
    setOpenItems(newOpenItems)
  }
  return (
    <section className="w-full pt-12 sm:pt-16 md:pt-20 lg:pt-[66px] pb-16 sm:pb-24 md:pb-32 lg:pb-40 px-4 sm:px-5 relative flex flex-col justify-center items-center">
      <div className="w-[250px] sm:w-[300px] h-[400px] sm:h-[500px] absolute top-[100px] sm:top-[150px] left-1/2 -translate-x-1/2 origin-top-left rotate-[-33.39deg] bg-blue-600/10 blur-[80px] sm:blur-[100px] z-0" />

      <div className="self-stretch pt-6 sm:pt-8 pb-6 sm:pb-8 md:pt-14 md:pb-14 flex flex-col justify-center items-center gap-2 relative z-10">
        <div className="flex flex-col justify-start items-center gap-3 sm:gap-4 max-w-2xl">
          <h2 className="w-full text-center text-foreground text-2xl sm:text-3xl md:text-4xl font-bold leading-tight sm:leading-10 break-words">
            Frequently Asked Questions
          </h2>
          <p className="text-center text-muted-foreground text-sm sm:text-base font-medium leading-relaxed break-words px-4">
            Everything you need to know about LexiAI and how it can help you access justice in Nigeria
          </p>
        </div>
      </div>

      <div className="w-full max-w-[700px] pt-0.5 pb-6 sm:pb-10 flex flex-col justify-start items-start gap-3 sm:gap-4 relative z-10">
        {faqData.map((faq, index) => (
          <FAQItem key={index} {...faq} isOpen={openItems.has(index)} onToggle={() => toggleItem(index)} />
        ))}
      </div>
    </section>
  )
}

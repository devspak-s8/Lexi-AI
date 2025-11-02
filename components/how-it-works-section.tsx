"use client"

import { MessageSquare, Shield, FileText, Users } from "lucide-react"

const steps = [
  {
    icon: MessageSquare,
    title: "Ask Your Legal Question",
    description:
      "Type your question in plain English or local languages. Our AI understands Nigerian law and provides clear, actionable answers.",
    step: "01",
  },
  {
    icon: Shield,
    title: "Report Incidents Anonymously",
    description:
      "Safely report police brutality, harassment, or abuse without revealing your identity. Our AI guides evidence collection.",
    step: "02",
  },
  {
    icon: FileText,
    title: "Generate Legal Documents",
    description:
      "Create properly formatted legal documents, contracts, and court filings that comply with Nigerian legal standards.",
    step: "03",
  },
  {
    icon: Users,
    title: "Connect with Lawyers",
    description:
      "When needed, get connected with qualified legal professionals in your area with your case already prepared.",
    step: "04",
  },
]

export function HowItWorksSection() {
  return (
    <section className="w-full py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-5 bg-slate-50/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-6">
            How LexiAI Works
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Get legal help in four simple steps. Our AI makes Nigerian law accessible to everyone.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-10">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 h-full">
                <div className="flex items-center justify-between mb-4 sm:mb-6">
                  <div className="bg-blue-100 rounded-full p-3 sm:p-4">
                    <step.icon className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" />
                  </div>
                  <span className="text-2xl sm:text-3xl font-bold text-blue-600/20">{step.step}</span>
                </div>

                <h3 className="text-lg sm:text-xl font-semibold text-black mb-3 sm:mb-4">{step.title}</h3>

                <p className="text-sm sm:text-base text-black ">{step.description}</p>
              </div>

              {/* Connection line for larger screens */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 -right-5 w-10 h-0.5 bg-blue-200" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

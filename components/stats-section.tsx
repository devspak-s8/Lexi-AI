import { Scale, Users, FileCheck, Shield } from "lucide-react"

const stats = [
  {
    icon: Users,
    number: "50,000+",
    label: "Nigerians Helped",
    description: "Legal questions answered across all 36 states",
  },
  {
    icon: FileCheck,
    number: "25,000+",
    label: "Documents Generated",
    description: "Legal documents created and filed successfully",
  },
  {
    icon: Shield,
    number: "1,200+",
    label: "Anonymous Reports",
    description: "Incidents reported safely without retaliation",
  },
  {
    icon: Scale,
    number: "98%",
    label: "Accuracy Rate",
    description: "Legal guidance accuracy verified by lawyers",
  },
]

export function StatsSection() {
  return (
    <section className="w-full py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-5 bg-blue-600">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
            Empowering Justice Across Nigeria
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Real impact, real results. See how LexiAI is making legal help accessible to every Nigerian.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="bg-white/10 rounded-full p-4 sm:p-6 w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 sm:mb-6 flex items-center justify-center">
                <stat.icon className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>

              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 sm:mb-3">{stat.number}</div>

              <div className="text-lg sm:text-xl font-semibold text-blue-100 mb-2">{stat.label}</div>

              <p className="text-sm sm:text-base text-blue-200 leading-relaxed">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

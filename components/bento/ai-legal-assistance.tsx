export default function AiLegalAssistance() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg p-6 flex flex-col justify-center items-center relative overflow-hidden">
      {/* Chat interface mockup */}
      <div className="w-full max-w-sm bg-background/80 backdrop-blur-sm rounded-xl p-4 space-y-3 border border-white/10">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
            <svg className="w-4 h-4 text-primary-foreground" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="bg-primary/10 rounded-lg p-3 flex-1">
            <p className="text-sm text-foreground">
              "My landlord is trying to evict me without proper notice. What are my rights?"
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-bold text-secondary-foreground">AI</span>
          </div>
          <div className="bg-secondary/20 rounded-lg p-3 flex-1">
            <p className="text-xs text-foreground">
              Under Nigerian law, landlords must give 6 months notice for yearly tenancies...
            </p>
          </div>
        </div>
      </div>

      {/* Floating elements */}
      <div className="absolute top-4 right-4 w-12 h-12 bg-primary/20 rounded-full animate-pulse" />
      <div className="absolute bottom-4 left-4 w-8 h-8 bg-secondary/30 rounded-full animate-bounce" />
    </div>
  )
}

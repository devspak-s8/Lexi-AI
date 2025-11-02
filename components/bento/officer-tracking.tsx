export default function OfficerTracking() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-blue-500/20 to-blue-500/5 rounded-lg p-6 flex flex-col justify-center items-center relative overflow-hidden">
      {/* Map interface mockup */}
      <div className="w-full max-w-sm bg-background/80 backdrop-blur-sm rounded-xl p-4 border border-white/10">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <span className="text-sm font-medium text-foreground">Lagos, Victoria Island</span>
        </div>

        <div className="bg-blue-500/10 rounded-lg p-3 mb-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-foreground">On-duty Officers</span>
            <span className="text-xs text-blue-400">3 found</span>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs">
              <div className="w-2 h-2 bg-green-400 rounded-full" />
              <span className="text-foreground">Officer A. Okafor - Badge #1247</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <div className="w-2 h-2 bg-green-400 rounded-full" />
              <span className="text-foreground">Officer B. Adebayo - Badge #1891</span>
            </div>
          </div>
        </div>

        <div className="text-xs text-muted-foreground text-center">Real-time officer tracking & identification</div>
      </div>

      {/* Location pin */}
      <div className="absolute bottom-4 right-4 w-8 h-8 bg-blue-500/30 rounded-full animate-ping" />
    </div>
  )
}

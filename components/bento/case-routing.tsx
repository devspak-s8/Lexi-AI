export default function CaseRouting() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-orange-500/20 to-orange-500/5 rounded-lg p-6 flex flex-col justify-center items-center relative overflow-hidden">
      {/* Routing flow mockup */}
      <div className="w-full max-w-sm bg-background/80 backdrop-blur-sm rounded-xl p-4 space-y-4 border border-white/10">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <span className="text-sm font-medium text-foreground">Auto-Routing</span>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-blue-500 rounded-full" />
            <div className="flex-1">
              <p className="text-xs text-foreground">Police Complaints Unit</p>
              <p className="text-xs text-muted-foreground">Case #PCU-2024-001</p>
            </div>
            <div className="w-2 h-2 bg-green-400 rounded-full" />
          </div>

          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-purple-500 rounded-full" />
            <div className="flex-1">
              <p className="text-xs text-foreground">Human Rights Commission</p>
              <p className="text-xs text-muted-foreground">Case #HRC-2024-045</p>
            </div>
            <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
          </div>

          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-pink-500 rounded-full" />
            <div className="flex-1">
              <p className="text-xs text-foreground">Gender Affairs Ministry</p>
              <p className="text-xs text-muted-foreground">Case #GAM-2024-012</p>
            </div>
            <div className="w-2 h-2 bg-gray-400 rounded-full" />
          </div>
        </div>

        <div className="text-xs text-muted-foreground text-center pt-2 border-t border-white/10">
          Smart routing to relevant authorities
        </div>
      </div>
    </div>
  )
}

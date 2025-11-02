export default function DocumentGeneration() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-green-500/20 to-green-500/5 rounded-lg p-6 flex flex-col justify-center items-center relative overflow-hidden">
      {/* Document preview mockup */}
      <div className="w-full max-w-sm bg-background/80 backdrop-blur-sm rounded-xl p-4 space-y-3 border border-white/10">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <span className="text-sm font-medium text-foreground">Legal Documents</span>
        </div>

        <div className="bg-green-500/10 rounded-lg p-3 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-foreground">Bail Application</span>
            <span className="text-xs text-green-400">Generated</span>
          </div>
          <div className="space-y-1">
            <div className="h-1 bg-green-500/30 rounded w-full" />
            <div className="h-1 bg-green-500/30 rounded w-3/4" />
            <div className="h-1 bg-green-500/30 rounded w-1/2" />
          </div>
        </div>

        <div className="bg-green-500/10 rounded-lg p-3 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-foreground">Complaint Letter</span>
            <span className="text-xs text-yellow-400">In Progress</span>
          </div>
          <div className="space-y-1">
            <div className="h-1 bg-green-500/30 rounded w-2/3" />
            <div className="h-1 bg-green-500/20 rounded w-1/3" />
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
            <path
              fillRule="evenodd"
              d="M4 5a2 2 0 012-2v1a2 2 0 002 2h8a2 2 0 002-2V3a2 2 0 012 2v6h-3a3 3 0 00-3 3v3H6a2 2 0 01-2-2V5zm11 8a1 1 0 013 0v3a1 1 0 11-2 0v-1l-1 1a1 1 0 01-1.414-1.414L15 14h-1a1 1 0 110-2h1z"
              clipRule="evenodd"
            />
          </svg>
          <span>Auto-generated based on case details</span>
        </div>
      </div>
    </div>
  )
}

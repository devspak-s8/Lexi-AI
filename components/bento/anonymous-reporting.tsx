export default function AnonymousReporting() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-red-500/20 to-red-500/5 rounded-lg p-6 flex flex-col justify-center items-center relative overflow-hidden">
      {/* Report form mockup */}
      <div className="w-full max-w-sm bg-background/80 backdrop-blur-sm rounded-xl p-4 space-y-4 border border-white/10">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <span className="text-sm font-medium text-foreground">Anonymous Report</span>
        </div>

        <div className="space-y-2">
          <div className="h-2 bg-primary/20 rounded w-3/4" />
          <div className="h-2 bg-primary/20 rounded w-1/2" />
          <div className="h-8 bg-primary/10 rounded" />
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
              clipRule="evenodd"
            />
          </svg>
          <span>Fully encrypted & anonymous</span>
        </div>
      </div>

      {/* Shield icon */}
      <div className="absolute top-4 right-4 w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
        <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
            clipRule="evenodd"
          />
        </svg>
      </div>
    </div>
  )
}

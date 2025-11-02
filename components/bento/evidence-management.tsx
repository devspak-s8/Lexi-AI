export default function EvidenceManagement() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-purple-500/20 to-purple-500/5 rounded-lg p-6 flex flex-col justify-center items-center relative overflow-hidden">
      {/* Evidence files mockup */}
      <div className="w-full max-w-sm bg-background/80 backdrop-blur-sm rounded-xl p-4 space-y-3 border border-white/10">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <span className="text-sm font-medium text-foreground">Evidence Files</span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-3 p-2 bg-purple-500/10 rounded-lg">
            <div className="w-8 h-8 bg-purple-500/20 rounded flex items-center justify-center">
              <svg className="w-4 h-4 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-xs text-foreground">incident_photo.jpg</p>
              <p className="text-xs text-muted-foreground">Encrypted</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-2 bg-purple-500/10 rounded-lg">
            <div className="w-8 h-8 bg-purple-500/20 rounded flex items-center justify-center">
              <svg className="w-4 h-4 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M18 3a1 1 0 00-1.196-.98l-10 2A1 1 0 006 5v9.114A4.369 4.369 0 005 14c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V7.82l8-1.6v5.894A4.37 4.37 0 0015 12c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V3z" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-xs text-foreground">witness_statement.mp3</p>
              <p className="text-xs text-muted-foreground">Encrypted</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-green-400">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
              clipRule="evenodd"
            />
          </svg>
          <span>End-to-end encrypted storage</span>
        </div>
      </div>
    </div>
  )
}

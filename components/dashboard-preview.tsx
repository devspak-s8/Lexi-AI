import Image from "next/image"

export function DashboardPreview() {
  return (
    <div className="w-full px-0 sm:px-4 lg:px-8">
      <div className="w-full bg-primary-light/50 rounded-none sm:rounded-2xl overflow-hidden shadow-2xl">
        <Image
          src="/images/dashboard-preview.png"
          alt="LexiAI legal assistant dashboard preview"
          width={1920}
          height={1080}
          className="w-full h-auto object-cover"
          priority
        />
      </div>
    </div>
  )
}

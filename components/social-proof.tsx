import Image from "next/image"

export function SocialProof() {
  return (
    <section className="self-stretch py-12 sm:py-16 flex flex-col justify-center items-center gap-4 sm:gap-6 overflow-hidden px-4">
      <div className="text-center text-gray-300 text-xs sm:text-sm font-medium leading-tight">
        Trusted by legal professionals and citizens across Nigeria
      </div>
      <div className="self-stretch grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 justify-items-center max-w-6xl mx-auto">
        {Array.from({ length: 8 }).map((_, i) => (
          <Image
            key={i}
            src={`/logos/logo0${i + 1}.svg`}
            alt={`Partner Organization ${i + 1}`}
            width={400}
            height={120}
            className="w-full max-w-[120px] sm:max-w-[200px] md:max-w-[400px] h-auto object-contain grayscale opacity-70"
          />
        ))}
      </div>
    </section>
  )
}

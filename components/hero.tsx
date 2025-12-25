import { Button } from "@/components/ui/button"
import { Apple } from "lucide-react"

export function Hero() {
  return (
    <section className="relative pt-20 pb-32 px-6 overflow-hidden">
      {/* Background Icon */}
      <div className="flex justify-center mb-12">
        <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center rotate-45">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
            <div className="w-8 h-8 bg-white rounded-lg -rotate-45" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="text-center max-w-2xl mx-auto relative z-10">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight text-balance">
          Dozens of apps.
          <br />
          One subscription.
          <br />
          $9.99
        </h1>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
          <Button
            size="lg"
            className="rounded-full bg-white text-black hover:bg-gray-200 px-8 py-6 text-base font-semibold"
          >
            Try free for 7 days
          </Button>
          <div className="flex gap-2">
            <button className="w-12 h-12 rounded-full border border-gray-700 flex items-center justify-center hover:bg-white/10 transition-colors">
              <Apple className="w-6 h-6 fill-current" />
            </button>
            <button className="w-12 h-12 rounded-full border border-gray-700 flex items-center justify-center hover:bg-white/10 transition-colors">
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
            </button>
          </div>
        </div>

        <p className="text-gray-400 text-sm max-w-sm mx-auto leading-relaxed">
          Power up your workflow with Setapp, a smart way to get apps.
        </p>
      </div>

      {/* Floating Badges */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Left Side */}
        <div className="floating-badge bg-[#e88d67] text-white -rotate-12 left-[10%] top-[15%]">Work with pics</div>
        <div className="floating-badge bg-white text-black rotate-12 left-[5%] top-[45%] flex items-center gap-2">
          <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-[10px] text-white">
            VPN
          </div>
          Ad blocker
        </div>
        <div className="floating-badge bg-[#5db9cf] text-white -rotate-6 left-[12%] bottom-[20%]">Boost teamwork</div>
        <div className="floating-badge bg-[#2d4d5e] text-white rotate-6 left-[8%] bottom-[10%]">Stay secure</div>

        {/* Right Side */}
        <div className="floating-badge bg-[#f5df4d] text-black rotate-12 right-[10%] top-[10%]">Fix WiFi</div>
        <div className="floating-badge bg-[#93c5fd] text-black -rotate-6 right-[15%] top-[25%]">Plan your day</div>
        <div className="floating-badge bg-[#ec4899] text-white rotate-6 right-[8%] top-[45%]">Manage your Mac</div>
        <div className="floating-badge bg-[#c084fc] text-white -rotate-12 right-[12%] bottom-[25%]">
          Convert HEIC to JPG
        </div>
        <div className="floating-badge bg-[#fb923c] text-white rotate-12 right-[15%] bottom-[10%]">Code easier</div>
      </div>
    </section>
  )
}

import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto w-full sticky top-0 z-50 bg-black/80 backdrop-blur-md">
      <div className="flex items-center gap-8">
        <Link href="/" className="flex items-center gap-2">
          <svg width="24" height="24" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 0L40 20L20 40L0 20L20 0Z" fill="#d4a373" />
            <path d="M20 8L32 20L20 32L8 20L20 8Z" fill="black" />
            <path d="M20 14L26 20L20 26L14 20L20 14Z" fill="#d4a373" />
          </svg>
        </Link>
      </div>
      <div className="flex items-center gap-4">
        <div className="hidden lg:flex items-center gap-6 text-[13px] font-medium text-gray-400 border-r border-gray-800 pr-6 mr-2">
          <Link href="#" className="hover:text-white transition-colors">
            How it works
          </Link>
          <Link href="#" className="hover:text-white transition-colors">
            All apps
          </Link>
          <Link href="#" className="hover:text-white transition-colors">
            Pricing
          </Link>
          <Link href="#" className="hover:text-white transition-colors">
            For Teams
          </Link>
          <Link href="#" className="hover:text-white transition-colors">
            Blog
          </Link>
          <Link href="#" className="hover:text-white transition-colors">
            Podcast
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-1.5 p-1 text-gray-400 hover:text-white">
            <svg width="18" height="12" viewBox="0 0 60 30" xmlns="http://www.w3.org/2000/svg">
              <clipPath id="s">
                <path d="M0,0 v30 h60 v-30 z" />
              </clipPath>
              <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
              <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
              <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#s)" stroke="#C8102E" strokeWidth="4" />
              <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
              <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
            </svg>
            <svg width="8" height="5" viewBox="0 0 8 5" fill="none" className="opacity-50">
              <path
                d="M1 1L4 4L7 1"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <Link href="#" className="text-[13px] font-medium text-gray-400 hover:text-white transition-colors ml-2">
            Sign in
          </Link>
          <Button
            variant="outline"
            className="rounded-md border-gray-700 text-white hover:bg-gray-800 hidden sm:flex bg-transparent h-9 px-4 text-xs font-bold"
          >
            Try free
          </Button>
        </div>
      </div>
    </nav>
  )
}

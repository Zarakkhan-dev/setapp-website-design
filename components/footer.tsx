import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ArrowRight,
  Twitter,
  Facebook,
  Instagram,
  Youtube,
  ChevronDown,
  Globe,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black pt-24 pb-12 relative mt-[30vh]">
      <div className="max-w-screen mx-auto px-6 relative z-10">
        <div className="bg-[#fcfaf7] rounded-[3.5rem] p-12 md:p-24 text-black mb-24 relative -mt-[65vh] shadow-lg mx-7">
          <div className="relative">
            <div className="mb-12">
              <svg width="48" height="48" viewBox="0 0 40 40" fill="none">
                <path d="M20 0L40 20L20 40L0 20L20 0Z" fill="#d4a373" />
                <path d="M20 8L32 20L20 32L8 20L20 8Z" fill="white" />
                <path d="M20 14L26 20L20 26L14 20L20 14Z" fill="#d4a373" />
              </svg>
            </div>
            <h2 className="text-4xl md:text-[52px] font-bold mb-10 max-w-2xl leading-[1.1] tracking-tight">
              Superpowers starting $9.99/month. Free for 7 days.
            </h2>
            <div className="flex flex-wrap gap-4">
              <Button className="rounded-md bg-[#1a1a1a] text-white hover:bg-black px-10 py-7 h-auto font-bold text-base">
                Get started now
              </Button>
              <Button
                variant="outline"
                className="rounded-md border-gray-300 text-black hover:bg-gray-50 px-10 py-7 h-auto font-bold bg-transparent text-base"
              >
                More about Setapp
              </Button>
            </div>
          </div>
        </div>

        {/* Real Footer */}
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-32">
            <div className="md:col-span-2 space-y-8">
              <div className="flex items-center gap-3 text-white font-bold text-xl tracking-tighter">
                <div className="w-6 h-6 bg-white rounded flex items-center justify-center">
                  <div className="w-3 h-3 bg-black rotate-45" />
                </div>
                SETAPP
              </div>
              <div className="space-y-4">
                <p className="text-sm">
                  Updates from our team, written with love ❤️
                </p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 flex-1 outline-none focus:ring-1 ring-white/20 transition-all"
                  />
                  <button className="bg-white text-black p-2 rounded-lg hover:bg-gray-200">
                    <ChevronDown className="w-5 h-5 -rotate-90" />
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-white text-sm font-semibold">Home</h4>
              <ul className="text-sm space-y-3">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    All Apps
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Setapp for Teams
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Podcast
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Download
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-white text-sm font-semibold">About</h4>
              <ul className="text-sm space-y-3">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Support
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Education Discount
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Family Plan
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    For Developers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Gift Cards
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Redeem Card or Code
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Setapp Reviews
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Affiliate Program
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Mac Developer Survey 2023
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-white text-sm font-semibold">
                Getting started with Setapp
              </h4>
              <ul className="text-sm space-y-3">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Remote access to other Mac
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Fix macOS Ventura problems
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Best productivity apps
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Best YouTube downloaders
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Uninstall apps
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="space-y-12">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="border border-white/20 px-2 py-1 rounded text-[10px] font-black tracking-tighter text-white/40">
                DMCA <span className="text-white/20">PROTECTED</span>
              </div>
              <div className="flex items-center gap-2 hover:text-white cursor-pointer text-sm font-medium transition-colors">
                <Globe className="w-4 h-4" />
                <span>English</span>
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>

            <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-12">
              <div className="text-[11px] leading-relaxed max-w-2xl opacity-50 font-medium">
                © 2023 Setapp Limited, 9 Tallow Street, Youghal, Co. Cork,
                P36YE14, Ireland. Reg. 584165. VAT ID: IE3425001BH
              </div>
              <div className="flex gap-6">
                <a
                  href="#"
                  className="text-gray-600 hover:text-white transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="text-gray-600 hover:text-white transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="text-gray-600 hover:text-white transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="text-gray-600 hover:text-white transition-colors"
                >
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>
            <div className="flex gap-8 text-[11px] font-bold uppercase tracking-widest whitespace-nowrap">
              <a href="#" className="hover:text-white transition-colors">
                Terms of Use
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

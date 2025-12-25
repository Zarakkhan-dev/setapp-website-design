import { ArrowRight, Play } from "lucide-react"
import Link from "next/link"

export function Features() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-t border-gray-800 pt-16">
        <h2 className="text-4xl font-bold">What you get on Setapp.</h2>
        <p className="text-gray-400 max-w-md text-sm leading-relaxed">
          With a single monthly subscription at $9.99, you get 240+ apps for your Mac.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Main Large Card */}
        <div className="md:col-span-2 bg-card-pink rounded-3xl p-8 md:p-12 overflow-hidden relative group">
          <div className="max-w-md mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">🧹</div>
              </div>
              <h3 className="text-2xl font-bold text-white">Keep your Mac clean</h3>
            </div>
            <p className="text-white/80">Remove junk, scan for malware, wipe email attachments</p>
          </div>
          <div className="relative mx-auto max-w-4xl shadow-2xl rounded-2xl overflow-hidden border-8 border-white/10 translate-y-4">
            <img src="/cleanmymac-ui-screenshot.jpg" alt="Mac Cleanup App UI" className="w-full h-auto" />
          </div>
        </div>

        {/* Small Card 1 */}
        <div className="bg-card-beige rounded-3xl p-8 overflow-hidden flex flex-col justify-between group">
          <div>
            <div className="w-12 h-12 bg-white rounded-2xl shadow-sm mb-6 flex items-center justify-center">
              <Play className="w-5 h-5 text-blue-500 fill-current" />
            </div>
            <h3 className="text-2xl font-bold text-black mb-2">Write code</h3>
            <p className="text-black/60 text-sm">Create applications in more than 25 languages</p>
          </div>
          <div className="mt-8 shadow-xl rounded-xl overflow-hidden translate-y-4 group-hover:translate-y-2 transition-transform">
            <img src="/code-editor-screenshot.jpg" alt="Code Editor" className="w-full" />
          </div>
        </div>

        {/* Small Card 2 */}
        <div className="bg-card-blue rounded-3xl p-8 overflow-hidden flex flex-col justify-between text-white group">
          <div>
            <div className="w-12 h-12 bg-white/10 rounded-2xl mb-6 flex items-center justify-center">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-blue-400"
              >
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-2">Join meetings in a click</h3>
            <p className="text-white/60 text-sm">Quickly access links to your meetings from menu bar</p>
          </div>
          <div className="mt-8 shadow-xl rounded-xl overflow-hidden translate-y-4 group-hover:translate-y-2 transition-transform">
            <img src="/meeting-app-ui.jpg" alt="Meeting List" className="w-full" />
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-12">
        <Link
          href="#"
          className="flex items-center gap-2 text-gray-400 hover:text-white font-medium transition-colors group"
        >
          View all superpowers <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  )
}

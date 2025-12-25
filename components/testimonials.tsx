import { Play, ArrowLeft, ArrowRight } from "lucide-react"

export function Testimonials() {
  return (
    <section className="py-24 max-w-7xl mx-auto relative h-[50vh] ">
      <div className="px-6 mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-t border-gray-800 pt-16">
          <h2 className="text-4xl font-bold">Your Setapp journey.</h2>
          <p className="text-gray-400 max-w-md text-sm leading-relaxed">
            Type in your task into Setapp search and get instant app recommendations.
          </p>
        </div>
      </div>
      <div className="absolute ">
      <div className="relative mx-6">
        <div className="bg-[#765070] rounded-[3rem] overflow-hidden flex flex-col md:flex-row items-stretch">
          <div className="p-12 md:p-20 md:w-1/2 flex flex-col justify-between text-white relative">
            <p className="text-3xl md:text-[40px] font-medium leading-[1.15] mb-8">
              Musicians like Jason use Setapp to push the limits of their creativity, dancing through tasks for more
              time to play.
            </p>
            <div className="mt-auto">
              <p className="text-sm font-medium opacity-80 mb-12">Jason Staczek</p>
              <button className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition-transform shadow-2xl">
                <Play className="w-6 h-6 fill-current ml-1" />
              </button>
            </div>
          </div>
          <div className="md:w-1/2 relative min-h-[500px]">
            <img
              src="/man-smiling-portrait-high-quality.jpg"
              alt="Jason Staczek"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute top-8 right-8 flex gap-4">
              <button className="text-white/40 hover:text-white transition-colors">
                <ArrowLeft className="w-6 h-6" />
              </button>
              <button className="text-white/40 hover:text-white transition-colors">
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-2 mt-8 relative z-50">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className={`w-2 h-2 rounded-full ${i === 1 ? "bg-white" : "bg-white/20"}`} />
        ))}
      </div>
      </div>
    </section>
  )
}

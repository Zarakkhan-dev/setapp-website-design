import { Twitter, Instagram, Facebook, ArrowLeft, ArrowRight, Youtube } from "lucide-react"

const reviews = [
  {
    name: "Arash Pourhabibi",
    handle: "@ArashPourhabibi",
    text: "Have been using Setapp for almost two years, and I have to say it's the best and the most cost-effective way of having apps on Mac.",
    icon: <Twitter className="w-4 h-4 text-blue-400" />,
    color: "bg-[#71719A]",
  },
  {
    name: "Mauricio Sanchez",
    handle: "@m741s",
    text: "My favorites ❤️ from @Setapp Ulysses, CleanMyMac X, Paste, MindNode, Swift Publisher.",
    icon: <Instagram className="w-4 h-4 text-pink-500" />,
    color: "bg-[#D9AE89]",
  },
  {
    name: "Meredith Sweet",
    handle: "@meredith.sweet.silberstein",
    text: "For those of you that wonder where I discover/get all the awesome apps for my Mac that I use, a lot of them are from Setapp!",
    icon: <Facebook className="w-4 h-4 text-blue-600" />,
    color: "bg-[#765070]",
  },
]

export function Reviews() {
  return (
    <section className="pt-[40vh] py-[50vh] px-6 bg-white text-black ">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <h2 className="text-4xl font-bold mb-4">Setapp in your words.</h2>
            <p className="text-gray-500 text-sm">What you say about how Setapp powers you up.</p>
          </div>
          <div className="flex flex-col items-end gap-6">
            <div className="flex gap-4">
              <Facebook className="w-5 h-5 text-blue-600 fill-current cursor-pointer" />
              <Twitter className="w-5 h-5 text-blue-400 fill-current cursor-pointer" />
              <Instagram className="w-5 h-5 text-pink-500 cursor-pointer" />
              <Youtube className="w-5 h-5 text-red-600 fill-current cursor-pointer" />
            </div>
            <div className="flex gap-4">
              <ArrowLeft className="w-6 h-6 text-gray-300 cursor-pointer hover:text-black transition-colors" />
              <ArrowRight className="w-6 h-6 text-gray-400 cursor-pointer hover:text-black transition-colors" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <div
              key={i}
              className={`${review.color} rounded-[2rem] flex flex-col justify-between overflow-hidden h-full text-white`}
            >
              <div className="p-10 pt-12">
                <p className="text-xl font-medium leading-relaxed">"{review.text}"</p>
              </div>
              <div className="flex items-center justify-between p-10 pt-8 bg-[#F5F5F5] text-black">
                <div>
                  <p className="font-bold text-sm leading-tight">{review.name}</p>
                  <p className="text-xs text-gray-400 mt-1 font-medium">{review.handle}</p>
                </div>
                <div className="flex items-center gap-2">{review.icon}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-2 mt-12">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className={`w-1.5 h-1.5 rounded-full ${i === 1 ? "bg-gray-800" : "bg-gray-800"}`} />
          ))}
        </div>
      </div>
    </section>
  )
}

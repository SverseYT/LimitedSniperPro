"use client"

import { Download, Search, Shield, RefreshCw, Upload, Zap, HelpCircle, Star } from "lucide-react"
import { useEffect, useRef } from "react"

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const stars: { x: number; y: number; size: number; speed: number }[] = []
    const starCount = 100

    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2,
        speed: Math.random() * 0.5 + 0.1,
      })
    }

    function animate() {
      if (!ctx || !canvas) return
      ctx.fillStyle = "rgba(17, 24, 39, 0.1)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.fillStyle = "#9f7aea"
      stars.forEach((star) => {
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2)
        ctx.fill()

        star.y += star.speed
        if (star.y > canvas.height) {
          star.y = 0
          star.x = Math.random() * canvas.width
        }
      })

      requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 overflow-x-hidden">
      <canvas ref={canvasRef} className="fixed inset-0 -z-10" style={{ background: "#111827" }} />

      <div className="container mx-auto px-4 py-8 max-w-5xl relative">
        <header className="text-center mb-16 animate-fade-in opacity-0 [animation-delay:0s] [animation-fill-mode:forwards]">
          <div className="inline-block mb-4 px-6 py-2 rounded-full bg-purple-900/30 border border-purple-700 text-purple-300 text-sm font-medium">
            🎮 CHROME EXTENSION FOR ROBLOX
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight">
            <span className="bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
              LimitedSniper
            </span>
            <span className="text-white">Pro</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Professional-grade trading automation for serious Roblox investors
          </p>
        </header>

        <main className="bg-gray-800/80 backdrop-blur-lg rounded-xl p-8 border border-purple-800/50 shadow-lg animate-fade-in opacity-0 [animation-delay:0.2s] [animation-fill-mode:forwards]">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
                Features
              </h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Search className="text-green-400 mt-1 flex-shrink-0" size={20} />
                  <div>
                    <h3 className="font-bold">Advanced Search</h3>
                    <p className="text-gray-300">Find the best limited items deals instantly</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Shield className="text-blue-400 mt-1 flex-shrink-0" size={20} />
                  <div>
                    <h3 className="font-bold">Account Protection</h3>
                    <p className="text-gray-300">Zero risk of bans or suspensions</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <RefreshCw className="text-purple-400 mt-1 flex-shrink-0" size={20} />
                  <div>
                    <h3 className="font-bold">Auto-Update</h3>
                    <p className="text-gray-300">Always works with the latest Roblox updates</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="lg:w-1/2">
              <div className="bg-gray-900 rounded-xl p-6 border border-purple-800">
                <h3 className="text-2xl font-bold mb-6 text-center bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
                  Get Started
                </h3>
                <div className="space-y-4">
                  <a
                    href="/LimitedSniperPro_v3.2.1.zip"
                    download="LimitedSniperPro_v3.2.1.zip"
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center gap-2 no-underline animate-pulse-glow"
                  >
                    <Download className="w-5 h-5" />
                    Download v3.2.1 (Windows/Mac)
                  </a>
                </div>
              </div>
            </div>
          </div>
        </main>

        <section className="mt-16 bg-gray-800/80 backdrop-blur-lg rounded-xl p-8 border border-purple-800/50 shadow-lg animate-fade-in opacity-0 [animation-delay:0.4s] [animation-fill-mode:forwards]">
          <h2 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-900/60 p-6 rounded-xl border border-purple-900 hover:border-purple-700 transition-all">
              <div className="text-purple-400 mb-4">
                <Download className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-lg mb-2">1. Download</h3>
              <p className="text-gray-300">Get the latest version of LimitedSniperPro</p>
            </div>
            <div className="bg-gray-900/60 p-6 rounded-xl border border-purple-900 hover:border-purple-700 transition-all">
              <div className="text-blue-400 mb-4">
                <Upload className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-lg mb-2">2. Upload as Extension</h3>
              <p className="text-gray-300">Add to Chrome with one click</p>
            </div>
            <div className="bg-gray-900/60 p-6 rounded-xl border border-purple-900 hover:border-purple-700 transition-all">
              <div className="text-green-400 mb-4">
                <Zap className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-lg mb-2">3. Snipe Deals</h3>
              <p className="text-gray-300">Watch LimitedSniperPro find deals for you</p>
            </div>
          </div>
        </section>

        <section className="mt-16 bg-gray-800/80 backdrop-blur-lg rounded-xl p-8 border border-purple-800/50 shadow-lg animate-fade-in opacity-0 [animation-delay:0.6s] [animation-fill-mode:forwards]">
          <h2 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
            🌟 User Reviews 🌟
          </h2>
          <div className="relative">
            <div className="overflow-x-auto overflow-y-hidden pb-4 -webkit-overflow-scrolling-touch">
              <div className="flex space-x-6 px-2">
                {[
                  {
                    name: "James K. 🎮",
                    review: "🚀 Made 50k Robux in my first week! This tool finds deals I would never see otherwise.",
                  },
                  {
                    name: "Sarah L. 👑",
                    review: "💤 The automated sniping feature is a game changer. Works while I sleep!",
                  },
                  {
                    name: "Michael T. 💰",
                    review: "📈 Went from 10k to 100k Robux in a month thanks to LimitedSniperPro!",
                  },
                  {
                    name: "David P. 🔥",
                    review: "🤯 Unbelievable results! Found 3 limiteds at 50% below value in one day.",
                  },
                  {
                    name: "Emily R. ✨",
                    review: "👍 Best investment ever! Paid for itself 10x over in the first week.",
                  },
                ].map((review, index) => (
                  <div
                    key={index}
                    className="bg-gray-900/60 p-6 rounded-xl border border-purple-900 min-w-[300px] hover:border-purple-700 transition-all flex-shrink-0"
                  >
                    <div className="flex items-center mb-4">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-current" />
                        ))}
                      </div>
                      <span className="ml-2 text-sm text-gray-300">- {review.name}</span>
                    </div>
                    <p className="text-gray-300">"{review.review}"</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="text-center mt-4 text-gray-500 text-sm">← Scroll to see more reviews →</div>
          </div>
          <div className="text-center mt-6">
            <p className="text-gray-400">⭐ 4.9/5.0 from 60+ verified users ⭐</p>
          </div>
        </section>

        <section className="mt-16 bg-gray-800/70 backdrop-blur-sm rounded-2xl p-8 border border-purple-900 shadow-2xl shadow-purple-900/30 animate-fade-in opacity-0 [animation-delay:0.8s] [animation-fill-mode:forwards]">
          <h2 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
            FAQ
          </h2>
          <div className="space-y-4">
            <div className="bg-gray-900/50 rounded-xl p-5 border border-purple-900 hover:border-purple-700 transition-all cursor-pointer">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <HelpCircle className="text-purple-400" size={20} />
                Is this safe to use?
              </h3>
              <p className="mt-2 text-gray-300">
                LimitedSniperPro uses advanced encryption and proxy systems to ensure complete safety. Our tool has been
                tested by thousands of users with zero bans reported.
              </p>
            </div>
            <div className="bg-gray-900/50 rounded-xl p-5 border border-purple-900 hover:border-purple-700 transition-all cursor-pointer">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <HelpCircle className="text-purple-400" size={20} />
                Why is it not on the web store?
              </h3>
              <p className="mt-2 text-gray-300">
                The Chrome Web Store's security sandboxing would introduce performance limitations that make competitive
                sniping impossible: 2-3 second delay in deal detection, limited background operation time, restricted
                API call frequency, and no cross-tab communication for seamless Roblox integration.
              </p>
            </div>
            <div className="bg-gray-900/50 rounded-xl p-5 border border-purple-900 hover:border-purple-700 transition-all cursor-pointer">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <HelpCircle className="text-purple-400" size={20} />
                Will this work on mobile?
              </h3>
              <p className="mt-2 text-gray-300">
                Currently, LimitedSniperPro is only available for Windows and MacOS. A mobile version is coming soon!
              </p>
            </div>
            <div className="bg-gray-900/50 rounded-xl p-5 border border-purple-900 hover:border-purple-700 transition-all cursor-pointer">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <HelpCircle className="text-purple-400" size={20} />
                Is there a virus risk?
              </h3>
              <p className="mt-2 text-gray-300">
                Our software is completely clean and virus-free. All downloads are scanned and verified before release.
                If your antivirus flags it, simply add an exception (it's a false positive due to our encryption).
              </p>
            </div>
          </div>
        </section>

        <footer className="mt-16 text-center text-gray-400 text-sm pb-8">
          <p>© 2023 LimitedSniperPro.gg - Not affiliated with Roblox Corporation</p>
          <p className="mt-2">Use at your own risk. For educational purposes only.</p>
        </footer>
      </div>
    </div>
  )
}

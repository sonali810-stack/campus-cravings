'use client';

import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const outlets = [
  {
    id: 1,
    name: 'Kathi Junction',
    emoji: '🌯',
    desc: 'Sizzling kathi rolls, wraps & grilled delights made fresh daily.',
    tag: 'Rolls & Wraps',
    color: 'from-orange-500/20 to-red-500/20',
    borderColor: 'border-orange-500/30',
    tagColor: 'bg-orange-500/20 text-orange-300',
    popular: 'Paneer Tikka Roll',
    rating: '4.8',
    time: '10-15 min',
  },
  {
    id: 2,
    name: 'Chae Ok Please',
    emoji: '🍜',
    desc: 'Authentic Korean & Asian fusion noodles, rice bowls and more.',
    tag: 'Korean & Asian',
    color: 'from-purple-500/20 to-pink-500/20',
    borderColor: 'border-purple-500/30',
    tagColor: 'bg-purple-500/20 text-purple-300',
    popular: 'Tteokbokki',
    rating: '4.7',
    time: '12-18 min',
  },
  {
    id: 3,
    name: 'Maggi Hotspot',
    emoji: '🍝',
    desc: 'Campus favourite — Maggi variations, pasta & comfort food galore!',
    tag: 'Comfort Food',
    color: 'from-yellow-500/20 to-orange-500/20',
    borderColor: 'border-yellow-500/30',
    tagColor: 'bg-yellow-500/20 text-yellow-300',
    popular: 'Schezwan Maggi',
    rating: '4.9',
    time: '8-12 min',
  },
  {
    id: 4,
    name: 'Southern Stories',
    emoji: '🥘',
    desc: 'Authentic South Indian classics — dosas, idlis, sambhar & more.',
    tag: 'South Indian',
    color: 'from-green-500/20 to-teal-500/20',
    borderColor: 'border-green-500/30',
    tagColor: 'bg-green-500/20 text-green-300',
    popular: 'Masala Dosa',
    rating: '4.8',
    time: '10-15 min',
  },
];

const stats = [
  { value: '4', label: 'Food Outlets' },
  { value: '50+', label: 'Menu Items' },
  { value: '2K+', label: 'Happy Students' },
  { value: '4.8★', label: 'Avg Rating' },
];

const categories = [
  { emoji: '🌯', label: 'Rolls' },
  { emoji: '🍜', label: 'Noodles' },
  { emoji: '🍕', label: 'Fast Food' },
  { emoji: '🥘', label: 'Indian' },
  { emoji: '🥗', label: 'Healthy' },
  { emoji: '🧋', label: 'Beverages' },
  { emoji: '🍰', label: 'Desserts' },
  { emoji: '🍳', label: 'Breakfast' },
];

export default function HomePage() {
  return (
    <div className="page-bg">
      <Navbar />

      {/* ====== HERO SECTION ====== */}
      <section className="relative flex items-center overflow-hidden" style={{ minHeight: 'calc(100vh - 0px)' }}>
        {/* Ambient background blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-yellow-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-500/5 rounded-full blur-3xl" />
        </div>

        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgba(249,115,22,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.5) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* ---- Left: Text ---- */}
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 glass-orange rounded-full px-4 py-2 mb-6 text-sm text-orange-300 font-medium">
                <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse" />
                Now serving at Bennett University
              </div>

              {/* Headline */}
              <h1
                className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] mb-6 text-white"
                style={{ fontFamily: 'Sora, Inter, sans-serif' }}
              >
                Get Fresh
                <span className="gradient-text block">Food Delivered</span>
                In An Easy Way
              </h1>

              <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-lg">
                Campus Cravings brings the best food from your favourite university outlets right to your table. Fast, fresh, and absolutely delicious.
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4">
                <Link href="/menu" className="btn-primary inline-flex items-center gap-2 text-base">
                  Order Now
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 text-white hover:bg-white/10 transition-all text-base font-medium"
                >
                  Learn More
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/10">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                    <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* ---- Right: Image ---- */}
            <div className="relative flex items-center justify-center">
              {/* Glow ring */}
              <div className="absolute w-80 h-80 bg-orange-500/15 rounded-full blur-3xl animate-pulse" />

              {/* Food image in circle */}
              <div className="animate-float relative z-10 w-72 h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-orange-500/30 shadow-2xl shadow-orange-500/20">
                <Image
                  src="/main_img.png"
                  alt="Campus Cravings"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Floating chips */}
              <div
                className="absolute top-4 right-4 lg:right-0 glass-orange rounded-2xl p-3 shadow-lg z-20 animate-float"
                style={{ animationDelay: '0.6s' }}
              >
                <div className="text-2xl">🌯</div>
                <div className="text-xs text-orange-300 mt-1 font-medium">Kathi Roll</div>
              </div>

              <div
                className="absolute bottom-8 left-0 glass-orange rounded-2xl p-3 shadow-lg z-20 animate-float"
                style={{ animationDelay: '1.2s' }}
              >
                <div className="text-2xl">🍜</div>
                <div className="text-xs text-orange-300 mt-1 font-medium">Noodles</div>
              </div>

              <div
                className="absolute top-1/2 right-0 lg:-right-4 glass rounded-2xl px-3 py-2 shadow-lg z-20 animate-float"
                style={{ animationDelay: '1.8s' }}
              >
                <div className="flex items-center gap-1.5">
                  <span className="text-yellow-400">★</span>
                  <span className="text-sm font-bold text-white">4.9</span>
                </div>
                <div className="text-xs text-gray-400">Top Rated</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====== CATEGORIES ====== */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-10">
            What Are You <span className="gradient-text">Craving?</span>
          </h2>
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.label}
                href="/menu"
                className="flex flex-col items-center gap-2 p-4 glass rounded-2xl hover:glass-orange transition-all duration-200 card-hover group"
              >
                <span className="text-3xl group-hover:scale-110 transition-transform">{cat.emoji}</span>
                <span className="text-xs text-gray-400 group-hover:text-orange-300 transition-colors font-medium">{cat.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ====== OUTLETS ====== */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 glass-orange rounded-full px-4 py-2 mb-4 text-sm text-orange-300">
              🏪 Our Outlets
            </div>
            <h2
              className="text-4xl font-black text-white"
              style={{ fontFamily: 'Sora, Inter, sans-serif' }}
            >
              Explore <span className="gradient-text">Campus Eats</span>
            </h2>
            <p className="text-gray-400 mt-3 max-w-xl mx-auto">
              Four unique food outlets, each with its own speciality — all waiting to serve you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {outlets.map((outlet) => (
              <Link
                href="/menu"
                key={outlet.id}
                className={`group relative rounded-3xl border ${outlet.borderColor} bg-gradient-to-br ${outlet.color} p-6 card-hover transition-all duration-300 overflow-hidden`}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-orange-500/5 to-transparent" />

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                      {outlet.emoji}
                    </div>
                    <span className={`${outlet.tagColor} text-xs font-medium px-3 py-1 rounded-full`}>
                      {outlet.tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-orange-300 transition-colors">
                    {outlet.name}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">{outlet.desc}</p>

                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1 text-yellow-400">
                      <span>★</span>
                      <span className="font-semibold">{outlet.rating}</span>
                    </div>
                    <div className="text-gray-500 flex items-center gap-1">
                      <span>⏱</span>
                      <span>{outlet.time}</span>
                    </div>
                    <div className="ml-auto text-gray-400 text-xs">
                      Popular: <span className="text-orange-300">{outlet.popular}</span>
                    </div>
                  </div>
                </div>

                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                  <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ====== TESTIMONIAL / HIGHLIGHT ====== */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { emoji: '⚡', title: 'Super Fast', desc: 'Food ready in under 15 minutes' },
              { emoji: '🧑‍🍳', title: 'Fresh Daily', desc: 'Ingredients sourced fresh every day' },
              { emoji: '❤️', title: 'Student Favourite', desc: '2000+ happy students served' },
            ].map((item) => (
              <div key={item.title} className="glass rounded-3xl p-6 border border-white/10 flex items-center gap-4 card-hover">
                <div className="w-12 h-12 fire-bg rounded-2xl flex items-center justify-center text-2xl flex-shrink-0">
                  {item.emoji}
                </div>
                <div>
                  <h3 className="text-white font-bold">{item.title}</h3>
                  <p className="text-gray-400 text-sm mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== CTA ====== */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass rounded-3xl p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-red-500/10" />
            <div className="relative z-10">
              <h2
                className="text-4xl font-black text-white mb-4"
                style={{ fontFamily: 'Sora, Inter, sans-serif' }}
              >
                Ready to <span className="gradient-text">Order?</span>
              </h2>
              <p className="text-gray-400 text-lg mb-8">
                Log in to start ordering from your favourite campus outlets.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link href="/menu" className="btn-primary text-base inline-block">
                  Browse Menu 🍴
                </Link>
                <Link
                  href="/signup"
                  className="inline-flex items-center px-6 py-3 rounded-full border border-white/20 text-white hover:bg-white/10 transition-all font-medium text-base"
                >
                  Create Account
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

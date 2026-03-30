'use client';

import { useState } from 'react';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const galleryItems = [
  { src: '/gallery/gallary_1.jpg', label: 'Kathi Roll', category: 'Kathi Junction' },
  { src: '/gallery/gallary_2.jpg', label: 'Korean Bowl', category: 'Chae Ok Please' },
  { src: '/gallery/gallary_3.jpg', label: 'Dosa Platter', category: 'Southern Stories' },
  { src: '/gallery/gallary_4.jpg', label: 'Maggi Bowl', category: 'Maggi Hotspot' },
  { src: '/gallery/gallary_5.jpg', label: 'Snack Box', category: 'Kathi Junction' },
  { src: '/gallery/gallary_6.jpg', label: 'South Special', category: 'Southern Stories' },
  { src: '/gallery/cake.jpg', label: 'Dessert', category: 'Maggi Hotspot' },
  { src: '/gallery/panda.jpg', label: 'Asian Fusion', category: 'Chae Ok Please' },
  { src: '/gallery/Food-Plate.png', label: 'Food Platter', category: 'Southern Stories' },
  { src: '/gallery/galHead.png', label: 'Campus Spread', category: 'Kathi Junction' },
  { src: '/gallery/gallary_1.jpg', label: 'Fresh Roll', category: 'Kathi Junction' },
  { src: '/gallery/gallary_3.jpg', label: 'Crispy Dosa', category: 'Southern Stories' },
];

const filters = ['All', 'Kathi Junction', 'Chae Ok Please', 'Southern Stories', 'Maggi Hotspot'];

export default function GalleryPage() {
  const [active, setActive] = useState('All');
  const [lightbox, setLightbox] = useState<(typeof galleryItems)[number] | null>(null);

  const filtered = active === 'All' ? galleryItems : galleryItems.filter((i) => i.category === active);

  return (
    <div className="page-bg">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-12 px-4 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-orange-500/8 rounded-full blur-3xl" />
        <div className="max-w-3xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 glass-orange rounded-full px-4 py-2 mb-6 text-sm text-orange-300">
            📸 Our Gallery
          </div>
          <h1 className="text-5xl font-black font-['Sora',sans-serif] text-white mb-4">
            Food <span className="gradient-text">Gallery</span>
          </h1>
          <p className="text-gray-400 text-lg">
            A visual feast of everything delicious at Campus Cravings. Let the food speak for itself.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-6 px-4 sticky top-16 z-30 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-3 justify-center">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                active === f
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/25 scale-105'
                  : 'glass text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </section>

      {/* Hero banner */}
      <section className="relative h-72 mx-4 mt-8 rounded-3xl overflow-hidden max-w-6xl mx-auto">
        <Image
          src="/gallery/galHead.png"
          alt="Campus Cravings Gallery"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute bottom-6 left-8">
          <h2 className="text-3xl font-black text-white font-['Sora',sans-serif]">Our Gallery</h2>
          <p className="text-gray-300 text-sm mt-1">
            Welcome to our food gallery — feast your eyes on delectable dishes.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-12 px-4 pb-24">
        <div className="max-w-6xl mx-auto">
          <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 space-y-4">
            {filtered.map((item, i) => (
              <button
                key={`${item.label}-${i}`}
                onClick={() => setLightbox(item)}
                className="group relative w-full rounded-2xl overflow-hidden block border border-white/10 hover:border-orange-500/40 transition-all duration-300"
                style={{ breakInside: 'avoid' }}
              >
                <div className="relative w-full aspect-square">
                  <Image
                    src={item.src}
                    alt={item.label}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-white text-sm font-bold">{item.label}</p>
                    <p className="text-orange-300 text-xs">{item.category}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <div className="text-5xl mb-4">🖼️</div>
              <p className="text-gray-400">No items found</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-6"
          onClick={() => setLightbox(null)}
        >
          <div className="absolute inset-0 bg-black/85 backdrop-blur-md" />
          <div
            className="relative z-10 glass rounded-3xl overflow-hidden border border-white/20 max-w-lg w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 z-10 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/80 transition-colors text-lg"
              onClick={() => setLightbox(null)}
            >×</button>
            <div className="relative w-full aspect-video">
              <Image src={lightbox.src} alt={lightbox.label} fill className="object-cover" />
            </div>
            <div className="p-5">
              <h3 className="text-xl font-bold text-white">{lightbox.label}</h3>
              <span className="inline-block mt-2 glass-orange text-orange-300 text-sm px-3 py-1 rounded-full">{lightbox.category}</span>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

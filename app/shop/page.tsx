"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";


// --- Types ---
type Product = {
  id: number;
  image: string;
  title: string;
  price: string;
};

type ProductsByCategory = {
  [key: string]: Product[];
};

const cards = [
  { id: 1, image: "/merch1.jpg", title: "KATSEYE [BEAUTIFUL CHAOS] Official Merch", subtitle: "Check it out now!" },
  { id: 2, image: "/merch2.jpg", title: "KATSEYE 'Gnarly' Official Merch", subtitle: "Check it out now!" },
  { id: 3, image: "/merch3.jpg", title: "KATSEYE Capsule Drop", subtitle: "Available for a limited time" },
  { id: 4, image: "/merch4.jpg", title: "KATSEYE x Collab Series", subtitle: "Exclusive partnership collection" },
];

export default function ShopPage() {
  // --- Carousel setup ---
  const slides: Array<[typeof cards[0], typeof cards[0]]> = [];
  for (let i = 0; i < cards.length; i += 2) {
    const first = cards[i];
    const second = cards[i + 1] ?? cards[(i + 1) % cards.length];
    slides.push([first, second]);
  }
  const slidesDup = [...slides, ...slides, ...slides];
  const totalOriginalSlides = slides.length;

  const [index, setIndex] = useState(totalOriginalSlides);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [activeCategory, setActiveCategory] = useState("ALBUMS");

  const products: ProductsByCategory = {
    ALBUMS: [
      { id: 1, image: "/album1.jpg", title: "Sonder (Deluxe Edition)", price: "$12.99" },
      { id: 2, image: "/album2.jpg", title: "Amue", price: "$10.99" },
      { id: 3, image: "/album3.jpg", title: "Beautiful Chaos", price: "$9.99" },
    ],
    FILMS: [
      { id: 10, image: "/film1.jpg", title: "Amue (Short Film)", price: "$3.99" },
      { id: 11, image: "/film2.jpg", title: "Behind the Sound", price: "$2.99" },
      { id: 12, image: "/film3.jpg", title: "Beautiful Chaos: The Visual", price: "$4.99" },
    ],
    MERCH: [
      { id: 4, image: "/merch1.jpg", title: "Beautiful Chaos Tee", price: "$29.99" },
      { id: 5, image: "/merch2.jpg", title: "Gnarly Hoodie", price: "$49.99" },
      { id: 6, image: "/merch3.jpg", title: "KATSEYE Cap", price: "$24.99" },
    ],
    MEMBERSHIP: [
      { id: 7, image: "/member1.jpg", title: "Fan Access Tier", price: "$4.99/month" },
      { id: 8, image: "/member2.jpg", title: "Collector’s Club", price: "$9.99/month" },
      { id: 9, image: "/member3.jpg", title: "Backstage Pass", price: "$14.99/month" },
    ],
  };

  useEffect(() => {
    const update = () => setContainerWidth(containerRef.current?.clientWidth ?? 0);
    update();
    const ro = new ResizeObserver(update);
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => handleNext(), 3000);
    return () => clearInterval(interval);
  }, []);





  useEffect(() => {
  console.log("Shop page rendered");
}, []);







  const handleTransitionEnd = () => {
    if (index >= totalOriginalSlides * 2) {
      setIsTransitioning(false);
      setIndex(totalOriginalSlides);
      requestAnimationFrame(() => requestAnimationFrame(() => setIsTransitioning(true)));
    } else if (index < totalOriginalSlides) {
      setIsTransitioning(false);
      setIndex(totalOriginalSlides + (index % totalOriginalSlides));
      requestAnimationFrame(() => requestAnimationFrame(() => setIsTransitioning(true)));
    }
  };

  const cardWidth = 450;
  const handleNext = () => { setIndex(prev => prev + 1); setIsTransitioning(true); };
  const handlePrev = () => { setIndex(prev => prev - 1); setIsTransitioning(true); };

  if (containerWidth === 0) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50 py-8">
        <div ref={containerRef} className="relative w-full max-w-6xl h-[320px] overflow-hidden" />
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 py-8">
      {/* Feature Carousel */}
      <div ref={containerRef} className="relative w-[58%] max-w-5xl overflow-hidden mb-16">
        <button onClick={handlePrev} className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 p-2 rounded-full text-white z-10 transition">
          <ChevronLeft size={28} />
        </button>
        <button onClick={handleNext} className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 p-2 rounded-full text-white z-10 transition">
          <ChevronRight size={28} />
        </button>
        <div
          className="flex"
          onTransitionEnd={handleTransitionEnd}
          style={{
            width: `${slidesDup.length * containerWidth}px`,
            transform: `translateX(-${index * containerWidth}px)`,
            transition: isTransitioning ? "transform 0.4s ease-in-out" : "none",
          }}
        >
          {slidesDup.map((pair, i) => (
            <div key={i} className="flex-shrink-0" style={{ width: `${containerWidth}px` }}>
              <div className="flex w-full items-center justify-center gap-3">
                {pair.map((card) => (
                  <div key={card.id} className="flex-shrink-0" style={{ width: cardWidth }}>
                    <div className="rounded-3xl overflow-hidden relative bg-black">
                      <Image src={card.image} alt={card.title} width={800} height={500} className="object-cover w-full h-72 rounded-3xl opacity-90" />
                      <div className="absolute bottom-6 left-6 text-white">
                        <h2 className="text-xl font-bold mb-1">{card.title}</h2>
                        <p className="text-sm opacity-90">{card.subtitle}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Products + Updates Side by Side */}
      <div className="flex w-[90%] max-w-6xl gap-8">
        {/* Products Section */}
        <section className="flex-1 bg-white rounded-3xl shadow-lg p-4 text-black">
          <h2 className="text-2xl font-bold mb-4">Products</h2>

          <div className="flex gap-6 border-b border-gray-300 pb-3 mb-4">
            {["ALBUMS", "FILMS", "MERCH", "MEMBERSHIP"].map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-3 py-1.5 text-sm rounded-full font-medium transition-colors duration-200 ${activeCategory === category ? "bg-black text-white" : "text-black bg-transparent hover:bg-gray-100"}`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
{products[activeCategory].map(product => (
  <Link
    key={product.id}
    href={`/shop/${product.id}`}
    className="flex flex-col items-center bg-gray-100/50 rounded-2xl overflow-hidden hover:bg-gray-100 transition p-4 cursor-default"
  >
    <div className="w-full overflow-hidden rounded-xl">
      <Image
        src={product.image}
        alt={product.title}
        width={300}
        height={300}
        className="w-full h-44 object-cover transform transition-transform duration-300 ease-in-out hover:scale-105"
      />
    </div>
    <h3 className="text-base font-normal mt-3 mb-1 text-center w-full truncate">{product.title}</h3>
    <p className="text-base font-bold text-neutral-900 text-center w-full">{product.price}</p>
  </Link>
))}

          </div>
        </section>

        {/* Updates Section */}
        <section className="w-80 flex-shrink-0 bg-white rounded-3xl shadow-lg p-4 text-black flex flex-col">
          <h2 className="text-2xl font-bold mb-4">Updates</h2>
          <div className="flex-1 flex flex-col gap-4 overflow-y-auto">
            {[
              { id: 1, title: "New Album Out!", image: "/update1.jpg" },
              { id: 2, title: "Live Performance Announcement", image: "/update2.jpg" },
              { id: 3, title: "Behind the Scenes Video", image: "/update3.jpg" },
            ].map(update => (
              <div
                key={update.id}
                className="h-20 rounded-xl bg-cover bg-center relative flex items-end p-4 shadow-md"
                style={{ backgroundImage: `url(${update.image})` }}
              >
                {/* Optional overlay for readability */}
                <div className="absolute inset-0 bg-white/50 rounded-xl"></div>
                <h3 className="text-lg font-bold">{update.title}</h3>
              </div>
            ))}
          </div>
          <a
            href="/updates"
            className="mt-4 inline-flex items-center justify-end text-sm font-semibold text-black hover:text-gray-700"
          >
            See All <span className="ml-1">→</span>
          </a>
        </section>
      </div>
    </main>
  );
}

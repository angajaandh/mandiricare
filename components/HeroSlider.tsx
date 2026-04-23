'use client';

import * as React from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

const slides = [
  {
    image: 'https://www.mandirikartukredit.com/uploads/media/1-Banner-List-2R-3C-2025/BANNER-LIST-600x335px-2025_Power-Bill.jpg',
    alt: 'Power Bill'
  },
  {
    image: 'https://www.mandirikartukredit.com/uploads/media/1-Banner-List-2R-3C-2025/BANNER-LIST-600x335px-2025_Power-Installment.jpg',
    alt: 'Power Installment'
  },
  {
    image: 'https://www.mandirikartukredit.com/uploads/media/1-Banner-List-2R-3C-2025/BANNER-LIST-600x335px-2025_Power-Cash.jpg',
    alt: 'Power Cash'
  }
];

export default function HeroSlider() {
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full aspect-[2/1] sm:aspect-[16/6] md:aspect-[16/5] overflow-hidden bg-black">
      <div className="flex h-full transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${current * 100}%)` }}>
        {slides.map((slide, i) => (
          <div key={i} className="min-w-full h-full relative">
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              className="object-cover"
              priority={i === 0}
              referrerPolicy="no-referrer"
            />
          </div>
        ))}
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              current === i ? "w-6 bg-[#ffcc00]" : "w-1.5 bg-white/40"
            )}
          />
        ))}
      </div>
    </section>
  );
}

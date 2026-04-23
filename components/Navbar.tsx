'use client';

import * as React from 'react';
import Image from 'next/image';
import { Search, Menu, CreditCard, Lightbulb, MessageSquareDot } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface NavbarProps {
  onMenuClick: () => void;
}

export default function Navbar({ onMenuClick }: NavbarProps) {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={cn(
      "sticky top-0 z-40 w-full bg-white transition-all duration-300",
      scrolled ? "shadow-md py-1" : "py-2"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Top Row */}
        <div className="flex justify-end items-center gap-4 py-1.5">
          <div className="flex items-center gap-4 text-[#003d79]">
            <button className="hover:text-[#ffcc00] transition-colors cursor-pointer">
              <Lightbulb size={20} />
            </button>
            <button className="hover:text-[#ffcc00] transition-colors cursor-pointer">
              <MessageSquareDot size={20} />
            </button>
          </div>
          <motion.a
            href="https://apply.mandirikartukredit.com/rubah"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-[#ffcc00] text-[#003d79] px-3 py-1 rounded-md font-bold text-[11px] sm:text-xs flex items-center gap-2 shadow-sm"
          >
            <CreditCard size={14} />
            Apply Now
          </motion.a>
        </div>

        {/* Bottom Row */}
        <div className="flex justify-between items-center mt-1">
          <div className="flex items-center">
            <Image
              src="https://upload.wikimedia.org/wikipedia/commons/a/ad/Bank_Mandiri_logo_2016.svg"
              alt="Bank Mandiri"
              width={140}
              height={40}
              priority
              referrerPolicy="no-referrer"
              className="h-8 sm:h-10 w-auto"
            />
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <button className="w-8 h-8 flex items-center justify-center bg-[#f2f2f2] rounded-lg text-[#003d79] hover:bg-gray-200 transition-colors">
              <Search size={18} />
            </button>
            <button
              onClick={onMenuClick}
              className="h-8 px-3 flex items-center gap-2 bg-[#f2f2f2] rounded-lg text-[#003d79] font-bold text-[11px] sm:text-xs hover:bg-gray-200 transition-colors"
            >
              MENU
              <Menu size={18} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

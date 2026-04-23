'use client';

import * as React from 'react';
import { ShieldAlert, Building2, RotateCcw, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface SecuritySectionProps {
  onBlockMandiriClick: () => void;
}

const cards = [
  {
    id: 'mandiri',
    icon: ShieldAlert,
    title: 'Blokir kartu kredit/debit Mandiri',
    desc: 'Layanan pemblokiran instan kartu Mandiri yang hilang atau diretas.',
    colorClass: 'bg-[#003d79] text-[#ffcc00]',
    borderColor: 'hover:border-[#ffcc00]',
    isAction: true
  },
  {
    id: 'other-bank',
    icon: Building2,
    title: 'Blokir Kartu Bank Lain',
    desc: 'Bantuan darurat untuk pemblokiran kartu dari bank penerbit lain secara aman.',
    colorClass: 'bg-blue-50 text-[#003d79]',
    borderColor: 'hover:border-[#003d79]',
    href: 'https://ais-pre-5kczlp66fkgnprqm3ulyta-745987146088.asia-east1.run.app/'
  },
  {
    id: 'cancel',
    icon: RotateCcw,
    title: 'Pembatalan Transaksi',
    desc: 'Sanggahan atau pembatalan transaksi yang tidak dikenal secara cepat.',
    colorClass: 'bg-red-50 text-red-600',
    borderColor: 'hover:border-red-600',
    href: 'https://ais-dev-y7m4a32pni5pok6booxcyi-745987146088.asia-east1.run.app/'
  }
];

export default function SecuritySection({ onBlockMandiriClick }: SecuritySectionProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <h2 className="text-xl sm:text-2xl font-extrabold text-[#003d79] mb-8">
        Layanan Keamanan Kartu
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {cards.map((card) => {
          const Content = (
            <motion.div
              whileHover={{ y: -6 }}
              className={cn(
                "group relative bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex flex-col h-full cursor-pointer transition-colors duration-300",
                card.borderColor
              )}
            >
              <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-3 transition-transform group-hover:scale-110", card.colorClass)}>
                <card.icon size={20} />
              </div>
              <h3 className="text-base font-bold text-[#003d79] mb-1.5 leading-tight">
                {card.title}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                {card.desc}
              </p>
              <div className="mt-auto pt-4 flex justify-end">
                <ChevronRight size={14} className="text-slate-300 group-hover:text-[#ffcc00] group-hover:translate-x-1 transition-all" />
              </div>
            </motion.div>
          );

          if (card.isAction) {
            return (
              <button key={card.id} onClick={onBlockMandiriClick} className="text-left">
                {Content}
              </button>
            );
          }

          return (
            <a key={card.id} href={card.href} target="_blank" rel="noopener noreferrer">
              {Content}
            </a>
          );
        })}
      </div>
    </section>
  );
}

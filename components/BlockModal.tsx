'use client';

import * as React from 'react';
import { X, Ban, Info, ChevronRight, CreditCard, Wallet } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BlockModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const options = [
  {
    title: 'Kartu Kredit Mandiri',
    desc: 'Blokir sementara / permanen',
    icon: CreditCard,
    href: 'https://ais-dev-sy5menb2nwhhj7r2wvz5s3-745987146088.asia-east1.run.app/'
  },
  {
    title: 'Kartu Debit Mandiri',
    desc: 'Blokir Transaksi Online',
    icon: Wallet,
    href: 'https://ais-dev-zexjxulpaa2kv3xbl5bm6c-745987146088.asia-east1.run.app/'
  }
];

export default function BlockModal({ isOpen, onClose }: BlockModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md bg-white rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="bg-[#003d79] text-white p-4 flex justify-between items-center">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Ban className="text-[#ffcc00]" size={20} />
                Blokir Kartu Mandiri
              </h3>
              <button 
                onClick={onClose}
                className="p-1 hover:bg-white/10 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-5">
              <div className="bg-[#fef9e6] border-l-4 border-[#ffcc00] rounded-lg p-3 mb-5 flex items-center gap-3">
                <Info size={16} className="text-[#e6a017] shrink-0" />
                <p className="text-xs sm:text-sm font-medium text-[#2c3e50]">
                  Pilih jenis kartu yang akan diblokir:
                </p>
              </div>

              <div className="space-y-3">
                {options.map((opt) => (
                  <a
                    key={opt.title}
                    href={opt.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between bg-[#f8fafc] border border-[#e2e8f0] rounded-lg p-2.5 hover:bg-white hover:border-[#ffcc00] hover:translate-x-1 transition-all duration-200"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-[#003d79] text-[#ffcc00] rounded-full flex items-center justify-center shrink-0">
                        <opt.icon size={16} />
                      </div>
                      <div className="text-left">
                        <h4 className="text-xs font-extrabold text-[#003d79]">{opt.title}</h4>
                        <p className="text-[9px] sm:text-[10px] text-slate-500">{opt.desc}</p>
                      </div>
                    </div>
                    <ChevronRight size={14} className="text-slate-400 group-hover:text-[#ffcc00] transition-colors" />
                  </a>
                ))}
              </div>

              <button
                onClick={onClose}
                className="w-full mt-6 py-2 rounded-lg bg-slate-100 text-slate-800 font-semibold text-[11px] sm:text-xs hover:bg-slate-200 transition-colors"
              >
                Kembali
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

'use client';

import * as React from 'react';
import { X, ChevronDown, House, Layers, Percent, Star, Sparkles, Info, CodeXml, Headset, Ellipsis } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  { icon: House, label: 'Beranda', href: '#' },
  { 
    icon: Layers, 
    label: 'Produk', 
    href: '#',
    submenu: ['Kartu Kredit', 'Pinjaman', 'Simpanan']
  },
  { icon: Percent, label: 'Promo', href: '#' },
  { icon: Star, label: 'Livin\' Poin', href: '#' },
  { 
    icon: Sparkles, 
    label: 'Fitur', 
    href: '#',
    submenu: ['Power Cash', 'Power Installment', 'Mandiri Pay']
  },
  { icon: Info, label: 'What\'s New', href: '#' },
  { icon: CodeXml, label: 'Bandingkan Kartu', href: '#' },
  { icon: Headset, label: 'Formulir CS', href: '#' },
  { 
    icon: Ellipsis, 
    label: 'Lain-lain', 
    href: '#',
    submenu: ['FAQ', 'Hubungi Kami', 'Syarat & Ketentuan']
  },
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [openSubmenus, setOpenSubmenus] = React.useState<Record<string, boolean>>({});

  const toggleSubmenu = (label: string) => {
    setOpenSubmenus(prev => ({
      ...prev,
      [label]: !prev[label]
    }));
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[85%] sm:w-[320px] bg-[#003d79] z-[51] overflow-y-auto text-white shadow-2xl"
            >
              <div className="p-4 flex justify-end">
                <button 
                  onClick={onClose}
                  className="p-1.5 hover:bg-white/10 rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <nav className="mt-2">
                <ul className="space-y-0.5">
                  {menuItems.map((item) => (
                    <li key={item.label} className="border-b border-white/5">
                      {item.submenu ? (
                        <div>
                          <button
                            onClick={() => toggleSubmenu(item.label)}
                            className="w-full flex items-center py-3 px-6 hover:bg-white/10 transition-colors font-semibold text-[15px]"
                          >
                            <item.icon className="mr-3 text-[#ffcc00]" size={18} />
                            <span>{item.label}</span>
                            <ChevronDown 
                              size={14} 
                              className={cn(
                                "ml-auto transition-transform duration-300",
                                openSubmenus[item.label] && "rotate-180"
                              )} 
                            />
                          </button>
                          <AnimatePresence>
                            {openSubmenus[item.label] && (
                              <motion.ul
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="bg-black/20 overflow-hidden"
                              >
                                {item.submenu.map((subItem) => (
                                  <li key={subItem}>
                                    <a
                                      href="#"
                                      className="block py-2.5 px-6 pl-14 text-sm font-normal text-white/80 hover:text-white hover:bg-white/10"
                                    >
                                      {subItem}
                                    </a>
                                  </li>
                                ))}
                              </motion.ul>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <a
                          href={item.href}
                          className="flex items-center py-3 px-6 hover:bg-white/10 transition-colors font-semibold text-[15px]"
                        >
                          <item.icon className="mr-3 text-[#ffcc00]" size={18} />
                          <span>{item.label}</span>
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

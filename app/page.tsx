'use client';

import * as React from 'react';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import HeroSlider from '@/components/HeroSlider';
import SecuritySection from '@/components/SecuritySection';
import BlockModal from '@/components/BlockModal';

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [modalOpen, setModalOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <Navbar onMenuClick={() => setSidebarOpen(true)} />
      
      <main>
        <HeroSlider />
        <SecuritySection onBlockMandiriClick={() => setModalOpen(true)} />
      </main>
      
      <BlockModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />

      <footer className="bg-[#003d79] text-white py-6 text-center mt-auto">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-xs sm:text-sm font-semibold opacity-90">
            © 2025 PT Bank Mandiri (Persero) Tbk.
          </p>
        </div>
      </footer>
    </div>
  );
}

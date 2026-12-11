import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from '../navigation/Navbar';
import { SearchModal } from '../navigation/SearchModal';
import { ConciergeModal } from '../navigation/ConciergeModal';
import { CartDrawer } from '../cart/CartDrawer';
import { LuxuryToast } from '../ui/LuxuryToast';
import { CustomTextCursor } from '../ui/CustomTextCursor';
import { Footer } from './Footer';

export function MainLayout({ children }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="relative min-h-screen bg-[#08090B] text-[#F5F3EF] flex flex-col">
      <Navbar />

      <main className="flex-1">{children}</main>

      <Footer />

      {/* Global Overlays */}
      <CartDrawer />
      <SearchModal />
      <ConciergeModal />
      <LuxuryToast />
      <CustomTextCursor />
    </div>
  );
}

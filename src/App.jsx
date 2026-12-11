import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import { HomePage } from './pages/Home/HomePage';
import { WatchesPage } from './pages/Watches/WatchesPage';
import { ProductDetailsPage } from './pages/ProductDetails/ProductDetailsPage';
import { CartPage } from './pages/Cart/CartPage';
import { OurStoryPage } from './pages/OurStory/OurStoryPage';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <MainLayout>
      <Routes location={location}>
        <Route path="/" element={<HomePage />} />
        <Route path="/watches" element={<WatchesPage />} />
        <Route path="/watches/categoria/:category" element={<WatchesPage />} />
        <Route path="/watches/:slug" element={<ProductDetailsPage />} />
        <Route path="/our-story" element={<OurStoryPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </MainLayout>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  );
}

export default App;

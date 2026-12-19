import { ThemeProvider } from './context/ThemeContext';
import { Layout } from './components/layout/Layout';
import { CartProvider } from './context/CartContext';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { EventsPage } from './pages/EventsPage';
import { VisitPage } from './pages/VisitPage';
import { UpdatesPage } from './pages/UpdatesPage';
import { ProductDetailPage } from './pages/ProductDetailPage';



function App() {
  return (
      <ThemeProvider>
        <CartProvider>
          <BrowserRouter>
            <Layout>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/shop" element={<ShopPage />} />
                <Route path="/product/:id" element={<ProductDetailPage />} />
                <Route path="/events" element={<EventsPage />} />
                <Route path="/visit" element={<VisitPage />} />
                <Route path="/updates" element={<UpdatesPage />} />
              </Routes>
            </Layout>
          </BrowserRouter>
        </CartProvider>
      </ThemeProvider>
  );
}

export default App;
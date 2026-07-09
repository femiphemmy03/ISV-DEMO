import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Catalogue from './pages/Catalogue';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Order from './pages/Order';
import Confirmation from './pages/Confirmation';
import WhatsAppPreview from './pages/WhatsAppPreview';
import RiderPreview from './pages/RiderPreview';
import About from './pages/About';

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalogue" element={<Catalogue />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/order" element={<Order />} />
            <Route path="/confirmation" element={<Confirmation />} />
            <Route path="/whatsapp-preview" element={<WhatsAppPreview />} />
            <Route path="/rider-preview" element={<RiderPreview />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </CartProvider>
  );
}

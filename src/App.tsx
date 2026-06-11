import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastProvider } from './components/Toast';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ChatBot } from './components/ChatBot';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetail } from './pages/ProductDetail';
import { Dashboard } from './pages/Dashboard';
import { Checkout } from './pages/Checkout';
import { Admin } from './pages/Admin';

export default function App() {
  return (
    <ToastProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-[#FFFDF8] dark:bg-zinc-950 text-[#2D2D2D] dark:text-zinc-200 transition-colors duration-300">
          
          {/* Main sticky top header bar */}
          <Navbar />

          {/* Core Route views */}
          <main className="flex-grow pt-20">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/admin" element={<Admin />} />
            </Routes>
          </main>

          {/* AI-powered search and recommendations float bot */}
          <ChatBot />

          {/* Footer segment */}
          <Footer />

        </div>
      </Router>
    </ToastProvider>
  );
}

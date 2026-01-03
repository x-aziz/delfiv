import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Society from './pages/Society';
import ServicesPage from './pages/ServicesPage';
import Solutions from './pages/Solutions';
import BlogPage from './pages/BlogPage';
import BlogPost from './pages/BlogPost';
import Support from './pages/Support';
import TSPlus from './pages/TSPlus';
import ContactPage from './pages/ContactPage';
import Login from './pages/Login';
import Register from './pages/Register';

function Router() {
  return (
    <BrowserRouter>
      <div className="bg-gray-900 text-white min-h-screen">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/societe" element={<Society />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:id" element={<BlogPost />} />
          <Route path="/support" element={<Support />} />
          <Route path="/tsplus" element={<TSPlus />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default Router;

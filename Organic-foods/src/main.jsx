import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from "react-router";
import './index.css'
import App from './App.jsx'
import Navbar from './Components/Navbar.jsx';
import Products from './Pages/Products.jsx';
import Footer from './Components/Footer.jsx';
import ProductView from './Pages/ProductView.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/products" element={<Products />} />
      <Route path="/product-view/:id" element={<ProductView />} />
      <Route path="/nav" element={<Navbar />} />
      <Route path="/footer" element={<Footer />} />
    </Routes>
  </BrowserRouter>
  </StrictMode>

,)

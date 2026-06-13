import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ProductsPage } from "./features/products/pages/ProductsPages.jsx"; 
import { ProductUnico } from "./features/products/pages/ProductUnico.jsx";
import { UsersPages } from "./features/users/pages/UsersPages.jsx";
import { Nav } from "./layouts/Nav.jsx";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className='app-container'>
        <Nav />
        <main className='main-content'>
          <Routes>
            <Route path="/" element={<Navigate to="/products" />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/producto/:id" element={<ProductUnico />} /> {/* Ruta oficial del examen */}
            <Route path="/users" element={<UsersPages />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
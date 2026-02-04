import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'


import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { AuthProvider } from "./context/AuthContext";



ReactDOM.createRoot(document.getElementById("root")).render(
  <WishlistProvider>
  <CartProvider>
    <BrowserRouter>
    <AuthProvider>
      <App />
      </AuthProvider>
    </BrowserRouter>
  </CartProvider>
  </WishlistProvider>
);

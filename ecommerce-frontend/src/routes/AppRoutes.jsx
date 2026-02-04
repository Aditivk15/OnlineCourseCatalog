/*import { Routes, Route } from "react-router-dom";
import MainLayout from "../components/shared/Layout/MainLayout";

import Home from "../pages/Home";
import Products from "../pages/Products";
import Cart from "../pages/Cart";

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
*/

import { Routes, Route } from "react-router-dom";
import MainLayout from "../components/shared/Layout/MainLayout";

import Home from "../pages/Home";
import Products from "../pages/Products";
import Cart from "../pages/Cart";
import ProductDetails from "../pages/Products/ProductDetails"; 
import ProductInfo from "../pages/ProductInfo";
import Wishlist from "../pages/Wishlist/Wishlist";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";

//import ProductInfo from "../pages/Products/ProductInfo";


const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:category" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        
        <Route path="/products/info/:id" element={<ProductInfo />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />


      </Route>
    </Routes>
  );
};

export default AppRoutes;

/*
function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl transition">
      
      <img
        src={product.image}
        alt={product.title}
        className="h-40 w-full object-contain mb-4"
      />

      <h3 className="font-semibold text-lg mb-1">
        {product.title}
      </h3>

      <p className="text-green-600 font-bold mb-3">
        ₹{product.price}
      </p>

      <button className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700">
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;


function ProductCard({ product }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "12px",
        padding: "16px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        transition: "0.3s",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <img
        src={product.image}
        alt={product.title}
        style={{
          height: "160px",
          width: "100%",
          objectFit: "contain",
          marginBottom: "16px",
        }}
      />

      <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "6px" }}>
        {product.title}
      </h3>

      <p style={{ color: "green", fontWeight: "bold", marginBottom: "12px" }}>
        ₹{product.price}
      </p>

      <button
        style={{
          marginTop: "auto",
          background: "#4f46e5",
          color: "#fff",
          padding: "10px",
          borderRadius: "8px",
          border: "none",
          cursor: "pointer",
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../../context/CartContext";

function ProductCard({ product }) {
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "16px",
        padding: "20px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
        display: "flex",
        flexDirection: "column",
      }}
    >
       CLICKABLE PRODUCT 
      <div
        onClick={() => navigate(`/products/${product.id}`)}
        style={{ cursor: "pointer" }}
      >
        <img
          src={product.image}
          alt={product.title}
          style={{
            height: "180px",
            width: "100%",
            objectFit: "contain",
            marginBottom: "12px",
          }}
        />

        <h3 style={{ textAlign: "center", fontSize: "18px" }}>
          {product.title}
        </h3>

         ⭐ RATINGS 
        <div style={{ textAlign: "center", color: "#facc15" }}>
          {"★".repeat(product.rating)}
          {"☆".repeat(5 - product.rating)}
        </div>

        <p
          style={{
            textAlign: "center",
            color: "green",
            fontWeight: "700",
            fontSize: "18px",
          }}
        >
          ₹{product.price}
        </p>
      </div>

      QUANTITY 
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "12px",
          margin: "12px 0",
        }}
      >
        <button onClick={() => setQty(qty > 1 ? qty - 1 : 1)}>−</button>
        <strong>{qty}</strong>
        <button onClick={() => setQty(qty + 1)}>+</button>
      </div>

       ADD TO CART 
      <button
        onClick={() => addToCart(product, qty)}
        style={{
          background: "#4f46e5",
          color: "#fff",
          padding: "12px",
          borderRadius: "10px",
          border: "none",
          cursor: "pointer",
          marginTop: "auto",
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
*/
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../../context/CartContext";
import { useWishlist } from "../../../context/WishlistContext";


function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [rating, setRating] = useState(product.rating || 0);
  const [hover, setHover] = useState(false);
  const { toggleWishlist, isWishlisted } = useWishlist();


  const discount = product.mrp
    ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
    : 0;

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: "#fff",
        borderRadius: "10px",
        padding: "10px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center", // ✅ CENTER EVERYTHING
        transition: "0.25s ease",
        boxShadow: hover
          ? "0 10px 20px rgba(0,0,0,0.18)"
          : "0 3px 8px rgba(0,0,0,0.1)",
        transform: hover ? "translateY(-3px)" : "none",
      }}
    >
      
      

      {/* IMAGE */}
      <div
        onClick={() => navigate(`/products/${product.id}`)}
        style={{ cursor: "pointer", width: "100%" }}
      >
        <img
          src={product.image}
          alt={product.title}
          style={{
            height: "110px",
            width: "100%",
            objectFit: "contain",
            marginBottom: "6px",
          }}
        />
{/* ❤️ WISHLIST BUTTON */}
  <button
    onClick={(e) => {
      e.stopPropagation();
      toggleWishlist(product);
    }}
    style={{
      position: "absolute",
      top: "8px",
      right: "8px",
      background: "#fff",
      border: "1px solid #e5e7eb",
      borderRadius: "50%",
      width: "32px",
      height: "32px",
      cursor: "pointer",
      fontSize: "16px",
      color: isWishlisted(product.id) ? "#dc2626" : "#6b7280",
    }}
    title="Add to Wishlist"
  >
    ♥
  </button>

      </div>

      {/* NAME */}
      <div
      style={{
        fontSize: "13px",
        fontWeight: "500",
        lineHeight: "1.3",
        textAlign: "center",
        marginBottom: "4px",

        display: "-webkit-box",        // 🔥 clamp magic
        WebkitLineClamp: 2,             // 🔒 2 lines only
        WebkitBoxOrient: "vertical",
        overflow: "hidden",
      }}
    >
      {product.title}
    </div>


      {/* RATINGS */}
      <div style={{ fontSize: "14px", marginBottom: "4px", textAlign: "center" }}>
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            onClick={() => setRating(star)}
            style={{
              cursor: "pointer",
              color: star <= rating ? "#facc15" : "#d1d5db",
            }}
          >
            ★
          </span>
        ))}
      </div>

       {/* PRIME BADGE */}
      {product.isPrime && (
        <div
          style={{
            fontSize: "11px",
            fontWeight: "700",
            color: "#2563eb",
            marginBottom: "2px",
            textAlign: "center",
          }}
        >
          PRIME
        </div>
      )}

       
      {/* PRICE (CENTERED) */}
      <div style={{ textAlign: "center", marginBottom: "2px" }}>
        <span
          style={{
            fontSize: "16px",
            fontWeight: "700",
            color: "#B12704",
          }}
        >
          ₹{product.price}
        </span>

        {product.mrp && (
          <span
            style={{
              marginLeft: "6px",
              fontSize: "12px",
              textDecoration: "line-through",
              color: "#6b7280",
            }}
          >
            ₹{product.mrp}
          </span>
        )}
      </div>

      {/* OFFER */}
      {product.mrp && (
        <div
          style={{
            fontSize: "12px",
            color: "#059669",
            fontWeight: "600",
            marginBottom: "6px",
            textAlign: "center",
          }}
        >
          {discount}% OFF
        </div>
      )}

      {/* PRODUCT INFO */}
      <button
        onClick={() => navigate(`/products/info/${product.id}`)}
        style={{
          background: "#f3f4f6",
          color: "#111",
          padding: "5px 8px",
          borderRadius: "6px",
          border: "none",
          cursor: "pointer",
          fontSize: "12px",
          marginBottom: "6px",
        }}
      >
        ℹ️ Product Info
      </button>

      {/* ADD TO CART */}
      <button
        onClick={() => addToCart(product, 1)}
        style={{
          marginTop: "auto",
          width: "100%",               // ✅ Amazon-style full width
          background: "#f59e0b",
          color: "#111",
          padding: "7px",
          borderRadius: "6px",
          border: "none",
          cursor: "pointer",
          fontSize: "13px",
          fontWeight: "600",
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;

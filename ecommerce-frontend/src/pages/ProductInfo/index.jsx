import { useParams } from "react-router-dom";
import { useState } from "react";
import products from "../../data/products";
import { useCart } from "../../context/CartContext";

import Pricing from "./Pricing";
import Variations from "./Variations";
import Delivery from "./Delivery";

const ProductInfo = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  

  const { addToCart } = useCart();

  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [qty, setQty] = useState(1);

  if (!product) {
    return <h2 style={{ textAlign: "center" }}>Product not found</h2>;
  }

  const category = product.category?.toLowerCase();


  const isDisabled =
    !selectedColor ||
    (product.category === "Fashion" && !selectedSize);

  return (
    <div
      style={{
        maxWidth: "1000px",
        margin: "40px auto",
        padding: "20px",
        display: "flex",
        gap: "40px",
      }}
    >
      {/* IMAGE */}
      <img
        src={product.image}
        alt={product.title}
        style={{
          width: "320px",
          objectFit: "contain",
          borderRadius: "12px",
          border: "1px solid #eee",
          padding: "10px",
        }}
      />

      {/* INFO */}
      <div style={{ flex: 1 }}>
        <h1 style={{ fontSize: "28px" }}>{product.title}</h1>

        {/* RATING */}
        <div style={{ color: "#facc15", fontSize: "22px" }}>
          {"★".repeat(product.rating)}
          {"☆".repeat(5 - product.rating)}
        </div>

        <Pricing product={product} />

         <p><strong>Category:</strong> {product.category}</p>
        <p><strong>Type:</strong> {product.type}</p>

        {/* ✅ ELECTRONICS DETAILS — ADD HERE */}
        {category === "electronics" && (
          <div style={{ marginTop: "16px" }}>
            <p><strong>Brand:</strong> {product.brand}</p>
            <p><strong>RAM:</strong> {product.ram}</p>
            <p><strong>Storage:</strong> {product.storage}</p>
          </div>
        )}


        <Variations
          product={product}
          category={category}
          selectedColor={selectedColor}
          setSelectedColor={setSelectedColor}
          selectedSize={selectedSize}
          setSelectedSize={setSelectedSize}
          qty={qty}
          setQty={setQty}
        />

        <button
          disabled={isDisabled}
          onClick={() =>
            addToCart(
              { ...product, selectedColor, selectedSize },
              qty
            )
          }
          style={{
            marginTop: "28px",
            background: isDisabled ? "#9ca3af" : "#4f46e5",
            color: "#fff",
            padding: "14px 28px",
            fontSize: "16px",
            borderRadius: "10px",
            border: "none",
            cursor: isDisabled ? "not-allowed" : "pointer",
            fontWeight: "600",
          }}
        >
          🛒 Add to Cart
        </button>

        

        <p style={{ marginTop: "20px", lineHeight: "1.6" }}>
          {product.description}
        </p>
      </div>
    </div>
  );
};

export default ProductInfo;

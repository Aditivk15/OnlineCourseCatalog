
import { useState } from "react";
import { useCart } from "../../context/CartContext";
import QuantitySelector from "../../components/shared/cart/QuantitySelector";
import PrimeBadge from "../../components/shared/cart/PrimeBadge";
import RatingStars from "../../components/shared/cart/RatingStars";

function CartItem({ item }) {
  const { removeFromCart, updateQty } = useCart();
  const [qty, setQty] = useState(item.qty);

  const discount = item.mrp
    ? Math.round(((item.mrp - item.price) / item.mrp) * 100)
    : 0;


  const handleQtyChange = (newQty) => {
  setQty(newQty);
  updateQty(
    item.id,
    item.selectedColor,
    item.selectedSize,
    newQty
  );
};

  return (
    <div
      style={{
        display: "flex",
        gap: "16px",
        padding: "16px 0",
        borderBottom: "1px solid #e5e7eb",
        maxWidth: "1100px", // 🖥 desktop friendly
        margin: "0 auto",
        flexWrap: "wrap", // 📱 allows stacking if needed
      }}
    >
      {/* 🟡 IMAGE */}
      <img
        src={item.image}
        alt={item.title}
        style={{
          width: "100px",
          height: "100px",
          objectFit: "contain",
          flexShrink: 0,
        }}
      />

      {/* 🟡 CONTENT */}
      <div style={{ flex: 1, minWidth: "220px" }}>
        {/* TITLE (2 lines only) */}
        <h4
          style={{
            fontSize: "14px",
            fontWeight: "500",
            lineHeight: "1.3",
            marginBottom: "4px",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {item.title}
        </h4>

        {/* ⭐ RATING */}
        <RatingStars rating={item.rating} />

        {/* 💰 PRICE */}
        <div style={{ marginTop: "6px" }}>
          <span
            style={{
              fontSize: "16px",
              fontWeight: "700",
              color: "#B12704",
            }}
          >
            ₹{item.price}
          </span>

          {item.mrp && (
            <>
              <span
                style={{
                  marginLeft: "6px",
                  fontSize: "13px",
                  textDecoration: "line-through",
                  color: "#6b7280",
                }}
              >
                ₹{item.mrp}
              </span>

              <div
                style={{
                  fontSize: "13px",
                  color: "#059669",
                  fontWeight: "600",
                }}
              >
                {discount}% OFF
              </div>
            </>
          )}
        </div>

        {/* 🚚 PRIME */}
        <PrimeBadge />

        {/* 🛠 ACTIONS */}
        <div
          style={{
            display: "flex",
            gap: "14px",
            marginTop: "10px",
            flexWrap: "wrap", // 📱 wraps on small screens
            alignItems: "center",
          }}
        >
          <QuantitySelector qty={qty} setQty={handleQtyChange} />

          <button
            onClick={() =>
            removeFromCart(
                item.id,
                item.selectedColor,
                item.selectedSize
            )
            }

            style={{
              background: "none",
              border: "none",
              color: "#007185",
              fontSize: "13px",
              cursor: "pointer",
            }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;


/*
export default function CartSummary() {
  const { cart } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty, 0
  );

  return (
    <div style={{
      padding: "16px",
      border: "1px solid #e5e7eb",
      borderRadius: "12px"
    }}>
      <h3>Subtotal ({cart.length} items)</h3>
      <h2>₹{total}</h2>

      <button style={{
        width: "100%",
        marginTop: "12px",
        background: "#facc15",
        border: "none",
        padding: "10px",
        borderRadius: "8px",
        fontWeight: 600
      }}>
        Proceed to Buy
      </button>
    </div>
  );
}

import { useCart } from "../../context/CartContext";

function CartSummary() {
  const { cart } = useCart();

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const totalMRP = cart.reduce(
    (sum, item) => sum + (item.mrp || item.price) * item.qty,
    0
  );

  const savings = totalMRP - subtotal;

  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: "12px",
        padding: "16px",
        background: "#fff",
        position: "sticky",
        top: "80px", // 🖥 sticks on desktop
      }}
    >
      SUBTOTAL 
      <h3 style={{ fontSize: "18px", marginBottom: "12px" }}>
        Subtotal ({cart.length} items):
        <span style={{ fontWeight: "700" }}> ₹{subtotal}</span>
      </h3>

       SAVINGS 
      {savings > 0 && (
        <p style={{ color: "#059669", fontSize: "14px" }}>
          You save ₹{savings}
        </p>
      )}

      CHECKOUT 
      <button
        style={{
          width: "100%",
          marginTop: "16px",
          background: "#facc15",
          border: "none",
          borderRadius: "8px",
          padding: "12px",
          fontWeight: "700",
          cursor: "pointer",
        }}
      >
        Proceed to Buy
      </button>

      TRUST TEXT 
      <p
        style={{
          fontSize: "12px",
          color: "#6b7280",
          marginTop: "10px",
        }}
      >
        Secure transaction
      </p>
    </div>
  );
}

export default CartSummary;
*/
import { useCart } from "../../context/CartContext";

function CartSummary() {
  const { cart } = useCart();

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  const totalMrp = cart.reduce(
    (total, item) =>
      total + (item.mrp ? item.mrp * item.qty : item.price * item.qty),
    0
  );

  const savings = totalMrp - subtotal;

  const totalItems = cart.reduce(
    (total, item) => total + item.qty,
    0
  );

  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "16px",
        borderRadius: "8px",
        maxWidth: "320px",
        position: "sticky",
        top: "20px",
        background: "#fff",
      }}
    >
      <h3 style={{ fontSize: "18px", marginBottom: "8px" }}>
        Subtotal ({totalItems} items):
      </h3>

      <div
        style={{
          fontSize: "20px",
          fontWeight: "700",
          color: "#B12704",
        }}
      >
        ₹{subtotal.toLocaleString()}
      </div>

      {savings > 0 && (
        <div
          style={{
            fontSize: "14px",
            color: "#067D62",
            marginTop: "6px",
            fontWeight: "600",
          }}
        >
          You saved ₹{savings.toLocaleString()}
        </div>
      )}

      <button
        style={{
          marginTop: "14px",
          width: "100%",
          background: "#FFD814",
          border: "1px solid #FCD200",
          padding: "10px",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "600",
        }}
      >
        Proceed to Buy
      </button>
     
      {/* TRUST TEXT */}
      <p
        style={{
          fontSize: "12px",
          color: "#6b7280",
          marginTop: "10px",
        }}
      >
        Secure transaction
      </p>

    </div>
  );
}

export default CartSummary;

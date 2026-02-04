/*const Cart = () => {
  return <h1 className="text-2xl font-bold">Cart Page</h1>;
};

export default Cart;

import { useCart } from "../../context/CartContext";

const Cart = () => {
  const { cart } = useCart();

  return (
    <div style={{ padding: "40px", maxWidth: "800px", margin: "auto" }}>
      <h2>Your Cart</h2>

      {cart.length === 0 && <p>Cart is empty</p>}

      {cart.map((item) => (
        <div
          key={item.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "16px",
            borderBottom: "1px solid #ddd",
          }}
        >
          <span>{item.title}</span>
          <span>Qty: {item.qty}</span>
          <span>₹{item.price * item.qty}</span>
        </div>
      ))}
    </div>
  );
};

export default Cart;

import { useCart } from "../../context/CartContext";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";
import CartEmpty from "./CartEmpty";

export default function Cart() {
  const { cart } = useCart();

  if (cart.length === 0) return <CartEmpty />;

  return (
    <div style={{
      maxWidth: "1200px",
      margin: "auto",
      padding: "16px",
      display: "grid",
      gridTemplateColumns: "1fr 320px",
      gap: "24px"
    }}>
       LEFT *
      <div>
        {cart.map(item => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>

       RIGHT 
      <CartSummary />
    </div>
  );
}
*/
import { useCart } from "../../context/CartContext";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";

function Cart() {
  const { cart } = useCart();

  return (
    <div
      style={{
        display: "flex",
        gap: "24px",
        padding: "24px",
        maxWidth: "1200px",
        margin: "0 auto",
        flexWrap: "wrap", // 📱 stack on mobile
      }}
    >
      {/* LEFT: CART ITEMS */}
      <div style={{ flex: 3, minWidth: "300px" }}>
        <h2 style={{ marginBottom: "16px" }}>Shopping Cart</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          cart.map((item) => (
            <CartItem key={item.id} item={item} />
          ))
        )}
      </div>

      {/* RIGHT: SUMMARY */}
      <div style={{ flex: 1, minWidth: "260px" }}>
        <CartSummary />
      </div>
    </div>
  );
}

export default Cart;

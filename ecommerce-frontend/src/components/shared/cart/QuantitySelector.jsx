/*export default function QuantitySelector({ qty, setQty }) {
  return (
    <div style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
      <button onClick={() => setQty(qty > 1 ? qty - 1 : 1)}>−</button>
      <span>{qty}</span>
      <button onClick={() => setQty(qty + 1)}>+</button>
    </div>
  );
}
*/
export default function QuantitySelector({ qty, setQty }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        border: "1px solid #d1d5db",
        borderRadius: "6px",
        overflow: "hidden",
      }}
    >
      <button onClick={() => setQty(qty > 1 ? qty - 1 : 1)}>−</button>
      <span style={{ padding: "0 12px" }}>{qty}</span>
      <button onClick={() => setQty(qty + 1)}>+</button>
    </div>
  );
}

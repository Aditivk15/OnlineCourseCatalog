const Variations = ({
  product,
  selectedColor,
  setSelectedColor,
  selectedSize,
  setSelectedSize,
  qty,
  setQty,
}) => {
  return (
    <>
      {/* COLOR */}
      <div style={{ marginTop: "18px" }}>
        <strong>Select Color:</strong>

        <div style={{ display: "flex", gap: "12px", marginTop: "10px" }}>
          {product.colors?.map((color) => (
            <div
              key={color}
              onClick={() => setSelectedColor(color)}
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "50%",
                backgroundColor: color.toLowerCase(),
                border:
                  selectedColor === color
                    ? "3px solid #111"
                    : "1px solid #ccc",
                cursor: "pointer",
              }}
            />
          ))}
        </div>
      </div>

      {/* SIZE (Fashion only) */}
      {product.category === "fashion" && (
        <div style={{ marginTop: "18px" }}>
          <strong>Select Size:</strong>

          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            {product.sizes?.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                style={{
                  padding: "8px 14px",
                  borderRadius: "6px",
                  background: selectedSize === size ? "#111" : "#fff",
                  color: selectedSize === size ? "#fff" : "#000",
                  border:
                    selectedSize === size
                      ? "2px solid #111"
                      : "1px solid #ccc",
                }}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* QUANTITY */}
      <div style={{ marginTop: "20px", display: "flex", gap: "12px" }}>
        <strong>Quantity:</strong>

        <button onClick={() => setQty(qty > 1 ? qty - 1 : 1)}>−</button>
        <span>{qty}</span>
        <button onClick={() => setQty(qty + 1)}>+</button>
      </div>
    </>
  );
};

export default Variations;

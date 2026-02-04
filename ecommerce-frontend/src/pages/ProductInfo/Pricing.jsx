const Pricing = ({ product }) => {
  const discount = product.mrp
    ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
    : 0;

  return (
    <>
      <div style={{ margin: "14px 0" }}>
        <span
          style={{
            fontSize: "26px",
            fontWeight: "700",
            color: "#B12704",
          }}
        >
          ₹{product.price}
        </span>

        {product.mrp && (
          <>
            <span
              style={{
                marginLeft: "12px",
                textDecoration: "line-through",
                color: "#6b7280",
                fontSize: "16px",
              }}
            >
              MRP ₹{product.mrp}
            </span>

            <span
              style={{
                marginLeft: "12px",
                color: "#059669",
                fontWeight: "600",
                fontSize: "16px",
              }}
            >
              ({discount}% OFF)
            </span>
          </>
        )}
      </div>

      <p style={{ color: "#059669", fontWeight: "600" }}>
        Inclusive of all taxes
      </p>
    </>
  );
};

export default Pricing;

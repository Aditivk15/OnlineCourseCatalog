/*import { useParams } from "react-router-dom";
import products from "../../data/products";

const ProductDetails = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) return <h2>Product not found</h2>;

  return (
    <div style={{ padding: "40px" }}>
      <img src={product.image} alt={product.title} height="300" />
      <h1>{product.title}</h1>
      <p>₹{product.price}</p>
      <p>{product.description}</p>
    </div>
  );
};

export default ProductDetails;
*/
import { useParams } from "react-router-dom";
import products from "../../data/products";

const ProductDetails = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) return <h2>Product not found</h2>;

  return (
    <div style={{ padding: "40px", maxWidth: "900px", margin: "auto" }}>
      <img
        src={product.image}
        alt={product.title}
        height="300"
        style={{ display: "block", marginBottom: "20px" }}
      />

      <h1>{product.title}</h1>

      {/* ⭐ STATIC DISPLAY IN DETAILS */}
      <div style={{ fontSize: "22px", color: "#facc15" }}>
        {"★".repeat(product.rating)}
        {"☆".repeat(5 - product.rating)}
      </div>

      <p style={{ fontSize: "20px", color: "green" }}>
        ₹{product.price}
      </p>

      <p>{product.description || "No description available."}</p>
    </div>
  );
};

export default ProductDetails;

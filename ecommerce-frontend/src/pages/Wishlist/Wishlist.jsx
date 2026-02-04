import { useWishlist } from "../../context/WishlistContext";
import ProductCard from "../../components/shared/ProductCard/ProductCard";

function Wishlist() {
  const { wishlist } = useWishlist();

  if (wishlist.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "40px" }}>
        <h2>Your Wishlist is empty</h2>
        <p>Add items by clicking the ❤️ icon</p>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "20px",
      }}
    >
      <h2 style={{ marginBottom: "20px" }}>Your Wishlist</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        {wishlist.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Wishlist;

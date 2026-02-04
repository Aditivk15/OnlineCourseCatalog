/*
import ProductCard from "../../components/shared/ProductCard";
import products from "../../data/products";

const FeaturedProducts = () => {
  const featured = products.slice(0, 4);

  return (
    <section className="py-12 px-6">
      <h2 className="text-2xl font-bold mb-6">Featured Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {featured.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default FeaturedProducts;


import products from "../../data/products";
import ProductCard from "../../components/shared/ProductCard";

function FeaturedProducts() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h2 className="text-3xl font-bold mb-8">Featured Products</h2>

      GRID 
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products.slice(0, 4).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
  
export default FeaturedProducts;


import products from "../../data/products";
import ProductCard from "../../components/shared/ProductCard";

const FeaturedProducts = () => {
  return (
    <div style={{ padding: "40px 24px", maxWidth: "1200px", margin: "0 auto" }}>
      
      <h2
        style={{
          fontSize: "28px",
          fontWeight: "700",
          marginBottom: "32px",
          textAlign: "center",
        }}
      >
        Featured Products
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "24px",
        }}
      >
        {products.slice(0, 4).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

    </div>
  );
};

export default FeaturedProducts;

import products from "../../data/products";
import ProductCard from "../../components/shared/ProductCard";

const FeaturedProducts = () => {
  return (
    <div
      style={{
        padding: "60px 24px",
        maxWidth: "1200px",
        margin: "0 auto",
        borderRadius: "12px",
        background: "linear-gradient(135deg, #71aae3, #a1c4fd)", // gradient background
      }}
    >
      <h2
        style={{
          fontSize: "28px",
          fontWeight: "700",
          marginBottom: "32px",
          textAlign: "center",
          color: "#fff", // white text
        }}
      >
        Featured Products
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "24px",
        }}
      >
        {products.slice(0, 4).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default FeaturedProducts;
*/

import products from "../../data/products";
import ProductCard from "../../components/shared/ProductCard";

const FeaturedProducts = () => {
  return (
    <section
      style={{
        background: "linear-gradient(135deg, #d0e0ef, #eef2ff)",
        padding: "60px 24px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        
        <h2
          style={{
            fontSize: "30px",
            fontWeight: "700",
            marginBottom: "40px",
            textAlign: "center",
            color: "#1f2933",
          }}
        >
          Featured Products
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "28px",
          }}
        >
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturedProducts;

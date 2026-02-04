/*import { Link } from "react-router-dom";

const categories = [
  { name: "Clothing", icon: "👕", path: "/products?category=clothing" },
  { name: "Electronics", icon: "📱", path: "/products?category=electronics" },
  { name: "Groceries", icon: "🛒", path: "/products?category=groceries" },
  { name: "Beauty", icon: "💄", path: "/products?category=beauty" },
  { name: "Home", icon: "🏠", path: "/products?category=home" },
];

const ProductCategory = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold mb-10">
        Shop by Category
      </h2>

      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {categories.map((cat, index) => (
          <Link
            key={index}
            to={cat.path}
            className="group bg-white rounded-xl border shadow-sm p-8 
                       flex flex-col items-center justify-center
                       hover:shadow-xl hover:-translate-y-2
                       transition-all duration-300"
          >
            <div className="text-5xl mb-4 group-hover:scale-110 transition">
              {cat.icon}
            </div>

            <h3 className="text-xl font-semibold text-gray-800 group-hover:text-[#23A6F0]">
              {cat.name}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default ProductCategory;



import CategoryCard from "./CategoryCard";
const ProductCategory = () => {
  return (
   
     <section className="py-12 px-6 text-center bg-gray-50">
      <h2 className="text-2xl font-semibold mb-8">
        Shop by Category
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
        <CategoryCard title="Electronics" path="/products/electronics" />
        <CategoryCard title="Fashion" path="/products/fashion" />
        <CategoryCard title="Home & Kitchen" path="/products/home" />
        <CategoryCard title="Beauty & Personal Care" path="/products/beauty" />
      </div>
    </section>

  );
};

export default ProductCategory;

import CategoryCard from "./CategoryCard";

const ProductCategory = () => {
  return (
    
    <section
  style={{
    padding: "48px 24px",
    backgroundColor: "#71aae3",//"#f9fafb",
    textAlign: "center",
  }}
>
  <h2 style={{ fontSize: "28px", fontWeight: "700", marginBottom: "32px" }}>
    Shop by Category
  </h2>

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      gap: "24px",
      maxWidth: "1100px",
      margin: "0 auto",
    }}
  >
    <CategoryCard
      title="Electronics"
      path="/products/electronics"
      bgColor="#E3F2FD"
      textColor="#0D47A1"
    />

    <CategoryCard
      title="Fashion"
      path="/products/fashion"
      bgColor="#FCE4EC"
      textColor="#880E4F"
    />

    <CategoryCard
      title="Home & Kitchen"
      path="/products/home"
      bgColor="#E8F5E9"
      textColor="#1B5E20"
    />

    <CategoryCard
      title="Beauty & Personal Care"
      path="/products/beauty"
      bgColor="#FFF3E0"
      textColor="#E65100"
    />
   
      </div>
    </section>
  );
};

export default ProductCategory;
*/

import CategoryCard from "./CategoryCard";

// Import images
import electronicsImg from "../../assets/Electronics.jpg";
import fashionImg from "../../assets/Fashion.jpg";
import homeImg from "../../assets/Home.jpg";
import beautyImg from "../../assets/Beauty.jpg";

const ProductCategory = () => {
  return (
    <section
      style={{
        padding: "48px 24px",
        backgroundColor: "#71aae3",
        textAlign: "center",
      }}
    >
      <h2 style={{ fontSize: "28px", fontWeight: "700", marginBottom: "32px" }}>
        Shop by Category
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "24px",
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        <CategoryCard
          title="Electronics"
          path="/products/electronics"
          image={electronicsImg}
          textColor="#fff"
        />

        <CategoryCard
          title="Fashion"
          path="/products/fashion"
          image={fashionImg}
          textColor="#fff"
        />

        <CategoryCard
          title="Home & Kitchen"
          path="/products/home"
          image={homeImg}
          textColor="#fff"
        />

        <CategoryCard
          title="Beauty & Personal Care"
          path="/products/beauty"
          image={beautyImg}
          textColor="#fff"
        />
      </div>
    </section>
  );
};

export default ProductCategory;

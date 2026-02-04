/*const ProductList = ({ category }) => {
  return (
    <div>
      Product List {category && `- ${category}`}
    </div>
  );
};

export default ProductList;


import ProductCard from "../../components/shared/ProductCard";

const ProductList = ({ products, category }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
export default ProductList;


import products from "../../data/products";
import ProductCard from "../../components/shared/ProductCard";

const ProductList = ({ category }) => {
  const filteredProducts = category
    ? products.filter(
        (product) => product.category === category.toLowerCase()
      )
    : products;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
      {filteredProducts.length > 0 ? (
        filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))
      ) : (
        <p className="text-gray-500">No products found</p>
      )}
    </div>
  );
};

export default ProductList;

import products from "../../data/products";
import ProductCard from "../../components/shared/ProductCard"; 
// or ProductCard/ProductCard if no index.jsx

const ProductList = ({ category }) => {
  const filteredProducts = category
    ? products.filter((p) => p.category === category)
    : products;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
      {filteredProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;

import products from "../../data/products";
import ProductCard from "../../components/shared/ProductCard";

const ProductList = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-10">

       🔥 THIS GRID FIXES EVERYTHING 
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

    </section>
  );
};

export default ProductList;

import products from "../../data/products";
import ProductCard from "../../components/shared/ProductCard";

const ProductList = () => {
  return (
    <div className="max-w-[1400px] mx-auto px-6 py-10">

      <h2 className="text-3xl font-bold mb-8">Products</h2>

      
      <div className="grid grid-cols-4 gap-6">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>

    </div>
  );
};

export default ProductList;
*/


import products from "../../data/products";
import ProductCard from "../../components/shared/ProductCard";

const ProductList = () => {
  return (
    <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "24px",
  }}
>
  {products.map((product) => (
    <ProductCard key={product.id} product={product} />
  ))}
</div>
  
  );
};

export default ProductList;

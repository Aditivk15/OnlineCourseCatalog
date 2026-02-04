
import { useParams } from "react-router-dom";
import ProductList from "./ProductList";

const Products = () => {
  const { category } = useParams();

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold mb-6 capitalize">
        {category ? category : "All Products"}
      </h1>

      <ProductList category={category} />
    </div>
  );
};

export default Products;

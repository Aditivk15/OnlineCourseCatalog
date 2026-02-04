/*const products = [
  {
    id: 1,
    title: "Smartphone",
    price: 15000,
    image: "https://via.placeholder.com/200",
  },
  {
    id: 2,
    title: "Laptop",
    price: 55000,
    image: "https://via.placeholder.com/200",
  },
  {
    id: 3,
    title: "Men T-Shirt",
    price: 799,
    image: "https://via.placeholder.com/200",
  },
  {
    id: 4,
    title: "Women Dress",
    price: 1499,
    image: "https://via.placeholder.com/200",
  },
];

export default products;


// src/data/products.js

import facecream from "../assets/products/beauty/facecream.jpg";
import hairoil from "../assets/products/beauty/hairoil.jpg";

import laptop from "../assets/products/electronics/laptop.jpg";
import smartphone from "../assets/products/electronics/smartphone.jpg";

import dress from "../assets/products/fashion/dress.jpg";
import tshirt from "../assets/products/fashion/tshirt.jpg";

import mixer from "../assets/products/home/mixer.jpg";
import pan from "../assets/products/home/pan.jpg";

const products = [
  {
    id: 1,
    title: "Face Cream",
    price: 299,
    category: "Beauty",
    image: facecream,
    rating: 4,
    category: "beauty",
    type: "Skin Care",
    colors: ["White", "Pink"],
    description: "Natural glow face cream for daily use",
  },
  {
    id: 2,
    title: "Hair Oil",
    price: 199,
    category: "Beauty",
    image: hairoil,
  },
  {
    id: 3,
    title: "Laptop",
    price: 55000,
    category: "Electronics",
    image: laptop,
  },
  {
    id: 4,
    title: "Smartphone",
    price: 22000,
    category: "Electronics",
    image: smartphone,
  },
  {
    id: 5,
    title: "Dress",
    price: 1499,
    category: "Fashion",
    image: dress,
  },
  {
    id: 6,
    title: "T-Shirt",
    price: 699,
    category: "Fashion",
    image: tshirt,
  },
  {
    id: 7,
    title: "Mixer Grinder",
    price: 3499,
    category: "Home",
    image: mixer,
  },
  {
    id: 8,
    title: "Non-Stick Pan",
    price: 999,
    category: "Home",
    image: pan,
  },
];

export default products;
*/
import facecream from "../assets/products/beauty/facecream.jpg";
import hairoil from "../assets/products/beauty/hairoil.jpg";

import laptop from "../assets/products/electronics/laptop.jpg";
import smartphone from "../assets/products/electronics/smartphone.jpg";

import dress from "../assets/products/fashion/dress.jpg";
import tshirt from "../assets/products/fashion/tshirt.jpg";

import mixer from "../assets/products/home/mixer.jpg";
import pan from "../assets/products/home/pan.jpg";

const products = [
  // BEAUTY
  {
    id: 1,
    title: "Face Cream",
    price: 299,        // Selling price
    mrp: 399,          // Original price
   // price: 299,
    category: "beauty",
    image: facecream,
    rating: 4,
    isPrime: true,
    type: "Skin Care",
    colors: ["White", "Pink"],
    description:
      "Natural glow face cream enriched with vitamins and aloevera for daily skincare.",
  },
  {
    id: 2,
    title: "Hair Oil",
    price: 199,
    mrp : 250,
    category: "beauty",
    image: hairoil,
    rating: 5,
    isPrime: true,
    type: "Hair Care",
    colors: ["Transparent"],
    description:
      "Nourishing hair oil that strengthens roots and promotes healthy hair growth.",
  },

  // ELECTRONICS
  {
    id: 3,
    title: "Laptop",
    price: 55000,
    mrp : 65000,
    category: "electronics",
    type: "Laptop",
    brand: "HP",
    ram: "16GB",
    storage: "512GB SSD",
    image: laptop,
    rating: 4,
    isPrime: true,
    type: "Computing Device",
    colors: ["Silver", "Gray"],
    description:
      "High-performance laptop suitable for work, study, and entertainment with long battery life.",
  },
  {
    id: 4,
    title: "Smartphone",
    price: 22000,
    mrp : 25000,
    category: "electronics",
    type: "Phone",
    brand: "Samsung",
    ram: "8GB",
    storage: "128GB",
    image: smartphone,
    rating: 5,
    isPrime: true,
    type: "Mobile Phone",
    colors: ["Black", "Blue", "White"],
    description:
      "Powerful smartphone with advanced camera, fast processor, and sleek design.",
  },

  // FASHION
  {
    id: 5,
    title: "Women Dress",
    price: 1499,
    mrp : 1700,
    category: "fashion",
    image: dress,
    rating: 4,
    isPrime: true,
    sizes: ["S", "M", "L", "XL", "XXL"],
    type: "Clothing",
    colors: ["Red", "Blue", "Black"],
    description:
      "Stylish and comfortable dress perfect for casual outings and special occasions.",
  },
  {
    id: 6,
    title: "Men T-Shirt",
    price: 699,
    mrp: 1000,
    category: "fashion",
    image: tshirt,
    rating: 4,
    isPrime: true,
    sizes: ["S", "M", "L", "XL", "XXL"],
    type: "Clothing",
    colors: ["White", "Black", "Green"],
    description:
      "Soft cotton t-shirt with modern fit, suitable for everyday wear.",
  },

  // HOME & KITCHEN
  {
    id: 7,
    title: "Mixer Grinder",
    price: 3499,
    mrp : 5000,
    category: "home",
    image: mixer,
    rating: 5,
    isPrime: true,
    type: "Kitchen Appliance",
    colors: ["White", "Gray"],
    description:
      "Powerful mixer grinder with multiple jars for efficient cooking and blending.",
  },
  {
    id: 8,
    title: "Non-Stick Pan",
    price: 999,
    mrp : 1200,
    category: "home",
    image: pan,
    rating: 4,
    isPrime: true,
    type: "Cookware",
    colors: ["Black"],
    description:
      "Durable non-stick pan for healthy, oil-free cooking with easy cleaning.",
  },
];

export default products;

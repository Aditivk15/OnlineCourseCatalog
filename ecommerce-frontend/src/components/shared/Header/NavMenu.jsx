//import NavBar from "./Header"
import React from "react";
import { Link } from "react-router-dom";
/*
const NavMenu = () => {
  return (
    <ul className="flex items-center gap-8 font-semibold text-gray-700">

      <li>
        <Link to="/" className="hover:text-[#23A6F0]">
          Home
        </Link>
      </li>

      <li>
        <Link to="/products" className="hover:text-[#23A6F0] flex items-center gap-1">
          Shop <span>▾</span>
        </Link>
      </li>

      <li>
        <Link to="/about" className="hover:text-[#23A6F0]">
          About
        </Link>
      </li>

      <li>
        <Link to="/blog" className="hover:text-[#23A6F0]">
          Blog
        </Link>
      </li>

      <li>
        <Link to="/contact" className="hover:text-[#23A6F0]">
          Contact
        </Link>
      </li>

      <li>
        <Link to="/pages" className="hover:text-[#23A6F0]">
          Pages
        </Link>
      </li>
    </ul>
  );
};

export default NavMenu;


const NavMenu = () => {
  return (
    <ul className="flex items-center gap-14 font-semibold text-gray-700 list-none">
    

      <li>
        <Link to="/" className="hover:text-[#23A6F0] transition">
          Home
        </Link>
      </li>

      <li>
        <Link
          to="/products"
          className="hover:text-[#23A6F0] flex items-center gap-1 transition"
        >
          Shop <span className="text-sm">▾</span>
        </Link>
      </li>

      <li>
        <Link to="/about" className="hover:text-[#23A6F0] transition">
          About
        </Link>
      </li>

      <li>
        <Link to="/blog" className="hover:text-[#23A6F0] transition">
          Blog
        </Link>
      </li>

      <li>
        <Link to="/contact" className="hover:text-[#23A6F0] transition">
          Contact
        </Link>
      </li>

      <li>
        <Link to="/pages" className="hover:text-[#23A6F0] transition">
          Pages
        </Link>
      </li>
    </ul>
  );
};

export default NavMenu;


const NavMenu = () => {
  return (
    <ul className="flex items-center font-semibold text-gray-700 list-none">
      <li className="mr-10">
        <Link to="/" className="hover:text-[#23A6F0] transition">
          Home
        </Link>
      </li>

      <li className="mr-10">
        <Link
          to="/products"
          className="hover:text-[#23A6F0] flex items-center gap-1 transition"
        >
          Shop <span className="text-sm">▾</span>
        </Link>
      </li>

      <li className="mr-10">
        <Link to="/about" className="hover:text-[#23A6F0] transition">
          About
        </Link>
      </li>

      <li className="mr-10">
        <Link to="/blog" className="hover:text-[#23A6F0] transition">
          Blog
        </Link>
      </li>

      <li className="mr-10">
        <Link to="/contact" className="hover:text-[#23A6F0] transition">
          Contact
        </Link>
      </li>

      <li>
        <Link to="/products" className="hover:text-[#23A6F0] transition">
          Products
        </Link>
      </li>
    </ul>
  );
};
export default NavMenu;
*/



const NavMenu = () => {
  // Common styles
  const ulStyle = {
    display: "flex",
    alignItems: "center",
    listStyle: "none",
    fontWeight: 600,
    color: "#4B5563", // gray-700
    margin: 0,
    padding: 0,
    gap: "40px", // spacing between items
  };

  const linkStyle = {
    textDecoration: "none",
    color: "#4B5563",
    transition: "color 0.3s",
  };

  const hoverStyle = {
    color: "#23A6F0",
  };

  // Inline hover effect using React onMouseEnter/onMouseLeave
  const [hoveredIndex, setHoveredIndex] = React.useState(null);

  const menuItems = [
    { name: "Home", to: "/" },
    { name: "Shop ▾", to: "/products" },
    { name: "About", to: "/about" },
    { name: "Blog", to: "/blog" },
    { name: "Contact", to: "/contact" },
    { name: "Products", to: "/products" },
  ];

  return (
    <ul style={ulStyle}>
      {menuItems.map((item, index) => (
        <li key={index}>
          <Link
            to={item.to}
            style={{
              ...linkStyle,
              color: hoveredIndex === index ? hoverStyle.color : linkStyle.color,
            }}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {item.name}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default NavMenu;

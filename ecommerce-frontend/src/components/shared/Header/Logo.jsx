/*const Logo = () => {
  return (
    <h1 className="text-2xl font-bold text-[#252B42]">
      BrandName
    </h1>
  );
};

export default Logo;

import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <Link to="/" className="flex items-center gap-2">
      <span className="text-3xl">🛍️</span>
      <span className="text-2xl font-bold text-gray-900">
        Shop<span className="text-blue-500">Ease</span>
      </span>
    </Link>
  );
};

export default Logo;


import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <Link to="/" className="flex flex-col leading-tight">
      
      //Logo + Brand 
      <div className="flex items-center gap-3">
        <span className="text-4xl">🛍️</span>

        
      </div>

      // Tagline 
      <span className="text-sm font-bold text-gray-900 tracking-wide">
        Smart Shopping, Made Easy
      </span>

    </Link>
  );
};

export default Logo;
*/

import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <Link 
      to="/" 
      style={{
        display: "flex",
        flexDirection: "column",
        lineHeight: "1.2",
        textDecoration: "none"
      }}
    >
      {/* Logo + Brand */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <span style={{ fontSize: "2.5rem" }}>🛍️</span>
      </div>

      {/* Tagline */}
      <span
        style={{
          fontSize: "0.875rem",
          fontWeight: "700",
          color: "#111827",
          letterSpacing: "0.05em",
          marginTop: "4px"
        }}
      >
        Smart Shopping, Made Easy
      </span>
    </Link>
  );
};

export default Logo;

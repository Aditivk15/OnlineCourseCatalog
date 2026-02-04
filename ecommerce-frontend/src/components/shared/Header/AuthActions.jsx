/*import { Link } from "react-router-dom";

const AuthActions = () => {
  return (
    <div className="flex items-center gap-6 text-[#6f42c1] font-medium">

      /* Login / Register *
      <Link
        to="/login"
        className="flex items-center gap-1 hover:underline"
      >
        👤 <span>Login</span>
      </Link>

      <Link
        to="/register"
        className="hover:underline"
      >
        Register
      </Link>

      * Search *
      <span className="cursor-pointer text-lg hover:scale-110 transition">
        🔍
      </span>

       Cart 
      <Link to="/cart" className="cursor-pointer hover:scale-110 transition"> 🛒 
       <span className="text-sm">1</span> </Link> 
       <span className="cursor-pointer hover:scale-110 transition"> ❤️ 
       <span className="text-sm">1</span> </span>

       Wishlist 
      
    </div>
  );
};

export default AuthActions;


import { Link } from "react-router-dom";

const AuthActions = () => {
  const iconStyle = {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    cursor: "pointer",
    fontSize: "16px",
    color: "#374151", // dark gray
    textDecoration: "none",
    transition: "transform 0.2s ease, color 0.2s ease",
  };

  const countStyle = {
    backgroundColor: "#f97316", // orange badge
    color: "#fff",
    fontSize: "12px",
    padding: "2px 6px",
    borderRadius: "999px",
    marginLeft: "4px",
    fontWeight: "600",
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "20px",
        fontFamily: "sans-serif",
      }}
    >
       Login 
      <Link
        to="/login"
        style={iconStyle}
        onMouseEnter={(e) => (e.target.style.color = "#2563eb")}
        onMouseLeave={(e) => (e.target.style.color = "#374151")}
      >
        👤 <span>Login / Register</span>
      </Link>

      

     Search
      <span
        style={{ ...iconStyle, fontSize: "18px" }}
        onMouseEnter={(e) => (e.target.style.transform = "scale(1.1)")}
        onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
      >
        🔍
      </span>

       Cart 
      <Link
        to="/cart"
        style={iconStyle}
        onMouseEnter={(e) => (e.target.style.transform = "scale(1.1)")}
        onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
      >
        🛒
        <span style={countStyle}>1</span>
      </Link>

       Wishlist 
      <span
        style={iconStyle}
        onMouseEnter={(e) => (e.target.style.transform = "scale(1.1)")}
        onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
      >
        ❤️
        <span style={countStyle}>1</span>
      </span>
    </div>
  );
};

export default AuthActions;

*/import { Link } from "react-router-dom";
import { useCart } from "../../../context/CartContext"; // ✅ ADD THIS
import { useNavigate } from "react-router-dom";


const AuthActions = () => {
  const { cart } = useCart(); // ✅ GET CART

  // ✅ TOTAL QUANTITY (Amazon logic)
  const totalItems = cart.reduce(
    (sum, item) => sum + item.qty,
    0
  );

  const iconStyle = {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    cursor: "pointer",
    fontSize: "16px",
    color: "#374151",
    textDecoration: "none",
    transition: "transform 0.2s ease, color 0.2s ease",
    position: "relative",
  };

  const cartCountStyle = {
    position: "absolute",
    top: "-6px",
    right: "-10px",
    backgroundColor: "#f97316", // Amazon orange
    color: "#fff",
    fontSize: "12px",
    minWidth: "18px",
    height: "18px",
    padding: "0 5px",
    borderRadius: "999px",
    fontWeight: "700",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    lineHeight: "1",
  };

  const navigate = useNavigate();

// 🔐 Check login status
const user = JSON.parse(localStorage.getItem("user"));

// 🚪 Logout function
const handleLogout = () => {
  localStorage.removeItem("user");
  navigate("/login");
  window.location.reload(); // refresh header instantly
};


  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "20px",
        fontFamily: "sans-serif",
      }}
    >
      {user ? (
  <>
    {/* 👋 USER NAME */}
    <span style={{ ...iconStyle, cursor: "default" }}>
      👋 {user.name || "User"}
    </span>

    {/* 🚪 LOGOUT */}
    <span
      onClick={handleLogout}
      style={{
        ...iconStyle,
        color: "#dc2626",
        fontWeight: "600",
      }}
    >
      Logout
    </span>
  </>
) : (
  <Link to="/login" style={iconStyle}>
    👤 <span>Login / Register</span>
  </Link>
)}


      {/* Search */}
      <span style={{ ...iconStyle, fontSize: "18px" }}>
        🔍
      </span>

      {/* 🛒 CART WITH BADGE */}
      <Link to="/cart" style={iconStyle}>
        🛒

        {/* 🔴 SHOW ONLY IF ITEMS EXIST */}
        {totalItems > 0 && (
          <span style={cartCountStyle}>
            {totalItems > 9 ? "9+" : totalItems}
          </span>
        )}
      </Link>

      

       {/* ❤️ WISHLIST (NO BADGE) */}
      <Link to="/wishlist" style={iconStyle} title="Wishlist">
        ❤️
      </Link>
      </div>
  );
};

export default AuthActions;

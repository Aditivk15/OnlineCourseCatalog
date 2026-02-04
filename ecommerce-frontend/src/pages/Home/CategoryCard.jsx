/*import { Link } from "react-router-dom";

function CategoryCard({ title, path }) {
  return (
    <Link
      to={path}
      className="
        bg-[#f5f7ff]
        p-10
        rounded-xl
        text-center
        text-[#222]
        font-semibold
        shadow-sm
        transition-all
        duration-300
        hover:bg-indigo-600
        hover:text-white
        hover:shadow-xl
        hover:-translate-y-2
        active:scale-95
        block
      "
    >
      <h3 className="text-xl mb-2">{title}</h3>
      <p className="text-sm opacity-80">

      </p>
    </Link>
  );
}

export default CategoryCard;


import { Link } from "react-router-dom";

function CategoryCard({ title, path, subtitle }) {
  return (
    <Link
      to={path}
      className="
        bg-[#f5f7ff]
        p-10
        rounded-xl
        text-center
        text-[#222]
        font-semibold
        shadow-sm
        transition-all
        duration-300
        hover:bg-indigo-600
        hover:text-white
        hover:shadow-xl
        hover:-translate-y-2
        active:scale-95
        block
      "
    >
      <h3 className="text-xl mb-2">{title}</h3>

      {subtitle && (
        <p className="text-sm opacity-80">
          {subtitle}
        </p>
      )}
    </Link>
  );
}

export default CategoryCard;
import { Link } from "react-router-dom";

const CategoryCard = ({ title, path, bgColor, textColor }) => {
  return (
    <Link
      to={path}
      style={{
        backgroundColor: bgColor,
        color: textColor,
        padding: "36px 20px",
        borderRadius: "16px",
        textDecoration: "none",
        fontSize: "20px",
        fontWeight: "600",
        boxShadow: "0 6px 15px rgba(0,0,0,0.08)",
        transition: "all 0.3s ease",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "150px",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-6px)";
        e.currentTarget.style.boxShadow =
          "0 10px 25px rgba(0,0,0,0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow =
          "0 6px 15px rgba(0,0,0,0.08)";
      }}
    >
      {title}
    </Link>
  );
};

export default CategoryCard;
*/
import { Link } from "react-router-dom";

const CategoryCard = ({ title, path, image, textColor }) => {
  return (
    <Link
      to={path}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "180px",
        borderRadius: "12px",
        textDecoration: "none",
        fontWeight: "600",
        fontSize: "18px",
        color: textColor || "#000",
        backgroundImage: `url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
        overflow: "hidden",
        transition: "transform 0.3s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      {/* Overlay to make text readable */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0, 0, 0, 0.35)",
        }}
      ></div>

      {/* Title */}
      <span style={{ position: "relative", zIndex: 1 }}>{title}</span>
    </Link>
  );
};

export default CategoryCard;

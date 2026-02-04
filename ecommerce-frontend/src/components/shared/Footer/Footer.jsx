/*const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white text-center py-4">
      Footer works ✅
    </footer>
  );
};

export default Footer;
*/

const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: "#000",
        color: "#fff",
        textAlign: "center",
        padding: "16px",
        marginTop: "40px",
      }}
    >
      <p style={{ fontSize: "14px", margin: 0 }}>
        © {new Date().getFullYear()} E-Shop. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;

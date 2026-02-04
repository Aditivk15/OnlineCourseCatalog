//import TopBar from"./Header"
const TopBar = () => {
  return (
    <div style={{ backgroundColor: "#252B42", color: "white" }}>
      <div style={{ 
        maxWidth: "1200px",
        margin: "0 auto",
        display: "flex",
        justifyContent: "space-between",
        padding: "8px 16px",
        fontSize: "14px",
        color: "white"
      }}>

        <div style={{ display: "flex", gap: "20px", color: "white" }}>
          <span> 📞 (225) 555-0118</span>
          <span>✉ shop@example.com</span>
        </div>

        <div style={{ display: "flex", gap: "20px", color: "white" }}>
          <span>Follow Us and get a chance to win 80% off </span>
        </div>

        <div style={{ display: "flex", gap: "10px", color: "white" }}>
          <span>Follow Us :</span>
          <span>📷</span>
          <span>📘</span>
          <span>🐦</span>
        </div>

      </div>
    </div>
  );
};

export default TopBar;

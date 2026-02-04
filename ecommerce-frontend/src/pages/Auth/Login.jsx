/*import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#f3f4f6",
      padding: "20px"
    }}>
      <div style={{
        width: "100%",
        maxWidth: "360px",
        background: "#fff",
        padding: "24px",
        border: "1px solid #ddd",
        borderRadius: "4px"
      }}>
        <h2 style={{ fontSize: "24px", marginBottom: "16px" }}>
          Sign in
        </h2>

        <label style={{ fontSize: "14px", fontWeight: "600" }}>
          Email or mobile phone number
        </label>
        <input
          type="text"
          placeholder="Enter email or phone"
          style={{
            width: "100%",
            padding: "8px",
            marginTop: "6px",
            marginBottom: "14px",
            border: "1px solid #a6a6a6",
            borderRadius: "3px"
          }}
        />

        <button style={{
          width: "100%",
          padding: "10px",
          background: "#facc15",
          border: "1px solid #a88734",
          borderRadius: "3px",
          fontWeight: "600",
          cursor: "pointer"
        }}>
          Continue
        </button>

        <p style={{
          fontSize: "12px",
          color: "#555",
          marginTop: "14px"
        }}>
          By continuing, you agree to Websites Conditions of Use and Privacy Notice.
        </p>

        <div style={{
          textAlign: "center",
          margin: "16px 0",
          fontSize: "12px",
          color: "#767676"
        }}>
          New to Website?
        </div>

        <Link
          to="/register"
          style={{
            display: "block",
            textAlign: "center",
            padding: "10px",
            border: "1px solid #adb1b8",
            borderRadius: "3px",
            textDecoration: "none",
            color: "#111"
          }}
        >
          Create your  account
        </Link>
      </div>
    </div>
  );
};

export default Login;
*/
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const handleLogin = () => {
    if (!email) {
      alert("Please enter email or phone");
      return;
    }

    // ✅ Save user in localStorage
    localStorage.setItem(
      "user",
      JSON.stringify({ name: email.split("@")[0], email })
    );

    navigate("/");
    window.location.reload(); // refresh header (Amazon-like)
  };

  return (
    <div style={container}>
      <div style={box}>
        <h2 style={title}>Sign in</h2>

        <label style={label}>Email or mobile phone number</label>
        <input
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
          placeholder="Enter email or phone"
        />

        <button style={button} onClick={handleLogin}>
          Continue
        </button>

        <p style={smallText}>
          By continuing, you agree to Website Conditions of Use and Privacy Notice.
        </p>

        <div style={divider}>New to Website?</div>

        <Link to="/register" style={linkButton}>
          Create your account
        </Link>
      </div>
    </div>
  );
};

/* ================= STYLES ================= */

const container = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f3f4f6",
};

const box = {
  width: "100%",
  maxWidth: "360px",
  background: "#fff",
  padding: "24px",
  border: "1px solid #ddd",
  borderRadius: "4px",
};

const title = {
  fontSize: "24px",
  marginBottom: "16px",
};

const label = {
  fontSize: "14px",
  fontWeight: "600",
};

const inputStyle = {
  width: "100%",
  padding: "8px",
  marginTop: "6px",
  marginBottom: "14px",
  border: "1px solid #a6a6a6",
  borderRadius: "3px",
};

const button = {
  width: "100%",
  padding: "10px",
  background: "#facc15",
  border: "1px solid #a88734",
  borderRadius: "3px",
  fontWeight: "600",
  cursor: "pointer",
};

const smallText = {
  fontSize: "12px",
  color: "#555",
  marginTop: "14px",
};

const divider = {
  textAlign: "center",
  margin: "16px 0",
  fontSize: "12px",
  color: "#767676",
};

const linkButton = {
  display: "block",
  textAlign: "center",
  padding: "10px",
  border: "1px solid #adb1b8",
  borderRadius: "3px",
  textDecoration: "none",
  color: "#111",
};

export default Login;

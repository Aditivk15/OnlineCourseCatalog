/*import { Link } from "react-router-dom";

const Register = () => {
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
          Create account
        </h2>

        <label style={{ fontSize: "14px", fontWeight: "600" }}>
          Your name
        </label>
        <input
          type="text"
          placeholder="First and last name"
          style={inputStyle}
        />

        <label style={{ fontSize: "14px", fontWeight: "600" }}>
          Mobile number or email
        </label>
        <input
          type="text"
          placeholder="Enter email or phone"
          style={inputStyle}
        />

        <label style={{ fontSize: "14px", fontWeight: "600" }}>
          Password
        </label>
        <input
          type="password"
          placeholder="At least 6 characters"
          style={inputStyle}
        />

        <button style={buttonStyle}>
          Continue
        </button>

        <p style={{
          fontSize: "12px",
          color: "#555",
          marginTop: "14px"
        }}>
          Already have an account?{" "}
          <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

const inputStyle = {
  width: "100%",
  padding: "8px",
  marginTop: "6px",
  marginBottom: "14px",
  border: "1px solid #a6a6a6",
  borderRadius: "3px"
};

const buttonStyle = {
  width: "100%",
  padding: "10px",
  background: "#facc15",
  border: "1px solid #a88734",
  borderRadius: "3px",
  fontWeight: "600",
  cursor: "pointer"
};

export default Register;
*/
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      alert("All fields are required");
      return;
    }

    const user = {
      name,
      email,
      password,
    };

    // Save user to localStorage
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("isLoggedIn", "true");

    alert("Registration successful!");
    navigate("/");
  };

  return (
    <div style={container}>
      <div style={box}>
        <h2 style={title}>Create Account</h2>

        <form onSubmit={handleRegister}>
          <label>Your name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={input}
          />

          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={input}
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={input}
          />

          <button type="submit" style={button}>
            Create your account
          </button>
        </form>

        <p style={text}>
          Already have an account?{" "}
          <Link to="/login" style={link}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

const container = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: "#f3f3f3",
};

const box = {
  width: "350px",
  backgroundColor: "#fff",
  padding: "20px",
  border: "1px solid #ddd",
  borderRadius: "4px",
};

const title = {
  marginBottom: "20px",
};

const input = {
  width: "100%",
  padding: "8px",
  margin: "6px 0 12px",
  border: "1px solid #a6a6a6",
  borderRadius: "3px",
};

const button = {
  width: "100%",
  padding: "10px",
  backgroundColor: "#f0c14b",
  border: "1px solid #a88734",
  cursor: "pointer",
  marginTop: "10px",
};

const text = {
  marginTop: "15px",
  fontSize: "14px",
};

const link = {
  color: "#0066c0",
  textDecoration: "none",
};


export default Register;

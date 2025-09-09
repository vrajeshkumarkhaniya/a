import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  let defaultUser = "usr";
  let defaultPassword = "user@123";

  let navigate = useNavigate();

  let [user, setUser] = useState("");
  let [pass, setPass] = useState("");

  // ✅ Password check (localStorage me agar new password hai to use karna)
  let savedPassword = localStorage.getItem("userPassword") || defaultPassword;

  let handleLogin = () => {
    if (defaultUser === user && savedPassword === pass) {
      alert("✅ Successful Login");
      navigate("/Home");
    } else {
      alert("❌ Invalid Credentials");
    }
  };

  return (
    <div className="login-container dark">
      <div className="login-box dark">
        <h1 className="login-title">Login</h1>

        <label htmlFor="username">Username</label>
        <input
          type="text"
          placeholder="Enter Username"
          onChange={(e) => setUser(e.target.value)}
        />

        <label htmlFor="password">Password</label>
        <input
          type="password"
          placeholder="Enter Password"
          onChange={(e) => setPass(e.target.value)}
        />

        <button className="login-btn" onClick={handleLogin}>
          Login
        </button>

        <p className="forgot-text">
          <Link to="/forget-password">Forgot Password?</Link>
        </p>

        <Link to="/SignUp" className="signup-link">
          Don’t have an account? Sign Up
        </Link>
      </div>
    </div>
  );
};

export default Login;

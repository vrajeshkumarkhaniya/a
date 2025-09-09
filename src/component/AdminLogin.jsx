import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  let [adminId, setAdminId] = useState("");
  let [adminPass, setAdminPass] = useState("");
  let navigate = useNavigate();

  // ✅ Hardcoded Admin Credentials
  let validAdminId = "admin";
  let validPassword = "admin@123";

  let handleAdminLogin = () => {
    if (adminId === validAdminId && adminPass === validPassword) {
      alert("✅ Welcome Admin!");
      navigate("/admin/dashboard");
    } else {
      alert("❌ Invalid Admin Credentials!");
    }
  };

  return (
    <div className="login-container dark">
      <div className="login-box dark">
        <h1 className="login-title">Admin Login</h1>

        <label>Admin ID</label>
        <input
          type="text" placeholder="Enter Admin ID" onChange={(e) => setAdminId(e.target.value)}
        />

        <label>Password</label>
        <input
          type="password"  placeholder="Enter Admin Password"   onChange={(e) => setAdminPass(e.target.value)}
        />

        <button className="login-btn" onClick={handleAdminLogin}>
          Login
        </button>
      </div>
    </div>
  );
};

export default AdminLogin;

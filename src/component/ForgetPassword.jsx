import { useState } from "react";
import { useNavigate } from "react-router-dom";

const ForgetPassword = () => {
  let [newPass, setNewPass] = useState("");
  let [confirmPass, setConfirmPass] = useState("");

  let navigate = useNavigate();

  let handleReset = () => {
    if (!newPass || !confirmPass) {
      alert("⚠️ Please fill all fields");
      return;
    }
    if (newPass !== confirmPass) {
      alert("❌ Passwords do not match!");
      return;
    }

    // ✅ Save new password in localStorage (simulate update)
    localStorage.setItem("userPassword", newPass);

    alert("✅ Password reset successful! Please login again.");
    navigate("/"); // redirect to login
  };

  return (
    <div className="login-container dark">
      <div className="login-box dark">
        <h1 className="login-title">Reset Password</h1>

        <label htmlFor="newPass">New Password</label>
        <input
          type="password"
          placeholder="Enter new password"
          onChange={(e) => setNewPass(e.target.value)}
        />

        <label htmlFor="confirmPass">Confirm Password</label>
        <input
          type="password"
          placeholder="Confirm new password"
          onChange={(e) => setConfirmPass(e.target.value)}
        />

        <button className="login-btn" onClick={handleReset}>
          Update Password
        </button>
      </div>
    </div>
  );
};

export default ForgetPassword;

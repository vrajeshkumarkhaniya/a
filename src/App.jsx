import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import LogIn from "./component/LogIn";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import SignUp from "./component/SignUp";
import Home from "./component/Home";
import Products from "./component/Products";
import ForgetPassword from "./component/ForgetPassword";
import AdminLogin from "./component/AdminLogin";   // ✅
import AdminDashboard from "./component/AdminDashboard"; // ✅

const Layout = () => {
  const location = useLocation();

  // Hide Navbar/Footer on login, signup, forget, and admin login page
  const hideLayout =
    location.pathname === "/" ||
    location.pathname === "/SignUp" ||
    location.pathname === "/forget-password" ||
    location.pathname === "/admin";

  return (
    <>
      {!hideLayout && <Navbar />}
      <Routes>
        <Route path="/" element={<LogIn />} />
        <Route path="/SignUp" element={<SignUp />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/Products" element={<Products />} />
        <Route path="/forget-password" element={<ForgetPassword />} />
        <Route path="/admin" element={<AdminLogin />} />          {/* ✅ */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} /> {/* ✅ */}
      </Routes>
      {!hideLayout && <Footer />}
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
};

export default App;

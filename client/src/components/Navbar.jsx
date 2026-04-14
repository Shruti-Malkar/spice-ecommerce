import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">🌿 HerboMart</div>
      

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/Products">Products</Link>
        <Link to="/product-details">Product Details</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/orders">Your Orders</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup">Signup</Link>
        <Link to="/admin">Admin</Link>
      </div>
    </nav>
  );
}

export default Navbar;
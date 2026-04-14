import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";
import Products from "./pages/Products";
import Home from "./pages/Home";
import Spices from "./pages/Spices";
import HerbalPowders from "./pages/HerbalPowders";
import HairCare from "./pages/HairCare";
import SkinCare from "./pages/SkinCare";
import HerbalTea from "./pages/HerbalTea";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Cart from "./pages/Cart";

function App() {
  return (
    <>
    <Navbar />

    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/spices" element={<Spices />} />
        <Route path="/products/herbalpowders" element={<HerbalPowders />} />
        <Route path="/products/haircare" element={<HairCare />} />
        <Route path="/products/skincare" element={<SkinCare />} />
        <Route path="/products/herbaltea" element={<HerbalTea />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>

    </>
  );
}

export default App;
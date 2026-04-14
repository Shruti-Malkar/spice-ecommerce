// src/pages/Spices.jsx

import { useNavigate } from "react-router-dom";

function Spices() {
  const navigate = useNavigate();

  const products = [
    { id: 1, name: "Turmeric Powder", price: 250, info: "Pure organic turmeric", image: "https://honeyandspice.in/cdn/shop/files/Lakadong_Turmeric_2.jpg?v=1762952715&width=840" },
    { id: 2, name: "Coriander Powder", price: 142, info: "Pure Organic Dhaniya Powder", image: "https://m.media-amazon.com/images/I/61G1tnzMDuL._SL1000_.jpg" },
    { id: 3, name: "Red Chili Powder", price: 120, info: "Spicy red chili powder", image: "https://m.media-amazon.com/images/I/81PwB+F-RaL._SL1500_.jpg" },
    { id: 4, name: "Cumin Seeds", price: 120, info: "Aromatic cumin seeds", image: "https://m.media-amazon.com/images/I/81PwB+F-RaL._SL1500_.jpg" },
    { id: 5, name: "Black Pepper", price: 220, info: "Strong and flavorful", image: "https://m.media-amazon.com/images/I/81XntY+5qUL._SL1500_.jpg" },
    { id: 6, name: "Cardamom", price: 350, info: "Premium green cardamom", image: "https://m.media-amazon.com/images/I/617Jxzh6S4L._SL1200_.jpg" },
    { id: 7, name: "Cloves", price: 300, info: "Aromatic dried cloves", image: "https://m.media-amazon.com/images/I/81TnsOfUnOL._SL1500_.jpg" },
    { id: 8, name: "Cinnamon Sticks", price: 349, info: "Natural cinnamon sticks", image: "https://m.media-amazon.com/images/I/71EKUsYt58L._SL1500_.jpg" },
    { id: 9, name: "Mustard Seeds", price: 153, info: "Fresh mustard seeds", image: "https://bharatvedica.com/cdn/shop/files/BVE-COM06357copy.jpg" },
    { id: 10, name: "Fenugreek Seeds", price: 230, info: "Healthy methi seeds", image: "https://m.media-amazon.com/images/I/816Rj-IUNNL._SL1500_.jpg" },
    { id: 11, name: "Fennel Seeds", price: 184, info: "Sweet saunf seeds", image: "https://m.media-amazon.com/images/I/41a4fb3nfnL._SY300_SX300_QL70_FMwebp_.jpg" },
    { id: 12, name: "Bay Leaf", price: 278, info: "Dried bay leaves", image: "https://m.media-amazon.com/images/I/71U76E+YyiL._SL1500_.jpg" },
    { id: 13, name: "Garam Masala", price: 280, info: "Traditional spice blend", image: "https://m.media-amazon.com/images/I/71njCzoYaQL._SL1500_.jpg" },
    { id: 14, name: "Chaat Masala", price: 160, info: "Tangy spice mix", image: "https://www.bbassets.com/media/uploads/p/l/301991_1-24-mantra-organic-masala-chaat.jpg" },
    { id: 15, name: "Sambar Powder", price: 52, info: "Authentic South Indian mix", image: "https://m.media-amazon.com/images/I/41x+qgzOvpL._SY300_SX300_QL70_FMwebp_.jpg" },
  ];

  const handleAddToCart = (product) => {
    const user = localStorage.getItem("user");

    // 🚨 If not logged in → redirect
    if (!user) {
      localStorage.setItem("redirectProduct", JSON.stringify(product));
      navigate("/login");
      return;
    }

    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];

    // ✅ Check if product already exists
    const existingProduct = existingCart.find(item => item.id === product.id);

    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      existingCart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(existingCart));

    alert("Product added to cart ✅");
  };

  return (
    <div style={{ padding: "60px 40px", textAlign: "center" }}>
      <h1 style={{ marginBottom: "50px", fontSize: "40px" }}>Spices</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "40px",
          maxWidth: "1300px",
          margin: "0 auto"
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "15px",
              padding: "25px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
              backgroundColor: "#fff"
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "100%",
                height: "280px",
                objectFit: "contain",
                borderRadius: "10px",
                marginBottom: "15px"
              }}
            />

            <h3>{product.name}</h3>
            <p style={{ color: "#555" }}>{product.info}</p>
            <p style={{ fontWeight: "bold" }}>₹{product.price}</p>

            <button
              onClick={() => handleAddToCart(product)}
              style={{
                marginTop: "10px",
                padding: "10px 18px",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                backgroundColor: "#28a745",
                color: "white"
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Spices;
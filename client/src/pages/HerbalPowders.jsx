// src/pages/HerbalPowders.jsx

import { useNavigate } from "react-router-dom";

function HerbalPowders() {

  const navigate = useNavigate();

  const handleAddToCart = (product) => {

    const user = localStorage.getItem("user");

    if (!user) {
      localStorage.setItem("redirectProduct", JSON.stringify(product));
      navigate("/login");
      return;
    }

    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingProduct = existingCart.find(item => item.id === product.id);

    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      existingCart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(existingCart));
    alert("Product added to cart ✅");
  };

  const products = [
    {
      id: 301,
      name: "Ashwagandha Powder",
      price: 249,
      info: "Boosts immunity & strength",
      image: "https://m.media-amazon.com/images/I/41hQOnA0KWL._SY300_SX300_QL70_FMwebp_.jpg"
    },
    {
      id: 302,
      name: "Amla Powder",
      price: 180,
      info: "Rich in Vitamin C",
      image: "https://m.media-amazon.com/images/I/41kAZzOxt6L._SY300_SX300_QL70_FMwebp_.jpg"
    }
    // 🔹 Continue ids 303, 304...
  ];

  return (
    <div style={{ padding: "60px 40px", textAlign: "center" }}>
      <h1>Herbal Powders</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "40px",
        maxWidth: "1200px",
        margin: "0 auto"
      }}>
        {products.map((product) => (
          <div key={product.id} style={{
            border: "1px solid #ddd",
            borderRadius: "15px",
            padding: "25px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
            backgroundColor: "#fff"
          }}>

            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "100%",
                height: "220px",
                objectFit: "contain",
                marginBottom: "15px"
              }}
            />

            <h3>{product.name}</h3>
            <p>{product.info}</p>
            <p>₹{product.price}</p>

            <button
              onClick={() => handleAddToCart(product)}
              style={{
                marginTop: "10px",
                padding: "10px 18px",
                border: "none",
                borderRadius: "8px",
                backgroundColor: "#28a745",
                color: "white",
                cursor: "pointer"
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

export default HerbalPowders;
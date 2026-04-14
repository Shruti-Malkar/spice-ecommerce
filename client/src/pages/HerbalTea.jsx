// src/pages/HerbalTea.jsx

import { useNavigate } from "react-router-dom";

function HerbalTea() {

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
      id: 401,
      name: "Tulsi Herbal Tea",
      price: 199,
      info: "Boosts immunity naturally",
      image: "https://m.media-amazon.com/images/I/51WlJz5nC2L._SL1000_.jpg"
    },
    {
      id: 402,
      name: "Ginger Tea",
      price: 149,
      info: "Good for digestion",
      image: "https://m.media-amazon.com/images/I/61L7uV9q2dL._SL1000_.jpg"
    },
    {
      id: 403,
      name: "Green Tea",
      price: 220,
      info: "Rich in antioxidants",
      image: "https://m.media-amazon.com/images/I/61LqQv+pmkL._SL1000_.jpg"
    }
  ];

  return (
    <div style={{ padding: "60px 40px", textAlign: "center" }}>
      <h1>Herbal Tea</h1>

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
            boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
          }}>

            <img
              src={product.image}
              alt={product.name}
              style={{ width: "100%", height: "220px", objectFit: "contain" }}
            />

            <h3>{product.name}</h3>
            <p>{product.info}</p>
            <p>₹{product.price}</p>

            <button
              onClick={() => handleAddToCart(product)}
              style={{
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

export default HerbalTea;
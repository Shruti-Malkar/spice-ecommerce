// src/pages/HairCare.jsx

import { useNavigate } from "react-router-dom";

function HairCare() {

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
      id: 201,
      name: "Amla Hair Oil",
      price: 299,
      info: "Strengthens hair & reduces hair fall",
      image: "https://m.media-amazon.com/images/I/41bFpt3MdKL._SY300_SX300_QL70_FMwebp_.jpg"
    },
    {
      id: 202,
      name: "Bhringraj Oil",
      price: 349,
      info: "Promotes natural hair growth",
      image: "https://m.media-amazon.com/images/I/319v+Q1komL._SY300_SX300_QL70_FMwebp_.jpg"
    },
    {
      id: 203,
      name: "Coconut Herbal Oil",
      price: 284,
      info: "Deep nourishment for scalp",
      image: "https://m.media-amazon.com/images/I/31iDmMLIjgS._SY300_SX300_QL70_FMwebp_.jpg"
    }
    // 🔹 Add remaining products same way with id: 204, 205...
  ];

  return (
    <div style={{ padding: "60px 40px", textAlign: "center" }}>
      <h1>Herbal Hair Care</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "40px",
        maxWidth: "1300px",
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
                height: "250px",
                objectFit: "contain",
                borderRadius: "10px",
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

export default HairCare;
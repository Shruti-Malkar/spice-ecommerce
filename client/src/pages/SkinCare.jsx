// src/pages/SkinCare.jsx

import { useNavigate } from "react-router-dom";

function SkinCare() {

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
      id: 501,
      name: "Aloe Vera Gel",
      price: 199,
      info: "Natural skin moisturizer",
      image: "https://m.media-amazon.com/images/I/51f7kJz7ZqL._SL1000_.jpg"
    },
    {
      id: 502,
      name: "Neem Face Pack",
      price: 149,
      info: "Removes acne & impurities",
      image: "https://m.media-amazon.com/images/I/61hKX5v2ZlL._SL1000_.jpg"
    },
    {
      id: 503,
      name: "Sandalwood Powder",
      price: 220,
      info: "Brightens skin naturally",
      image: "https://m.media-amazon.com/images/I/61zU5n5tZqL._SL1000_.jpg"
    }
  ];

  return (
    <div style={{ padding: "60px 40px", textAlign: "center" }}>
      <h1>Herbal Skin Care</h1>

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

export default SkinCare;
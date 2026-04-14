// src/pages/Cart.jsx

import { useState } from "react";

function Cart() {

  // ✅ Load cart directly during initial render (BEST METHOD)
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });

  const updateCart = (updatedCart) => {
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const removeItem = (id) => {
    const updatedCart = cart.filter(item => item.id !== id);
    updateCart(updatedCart);
  };

  const increaseQty = (id) => {
    const updatedCart = cart.map(item =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
    updateCart(updatedCart);
  };

  const decreaseQty = (id) => {
    const updatedCart = cart.map(item =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );
    updateCart(updatedCart);
  };

  const totalAmount = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        <h2>Your Cart is Empty 🛒</h2>
      </div>
    );
  }

  return (
    <div style={{ padding: "60px 40px" }}>
      <h1 style={{ textAlign: "center" }}>Your Cart</h1>

      {cart.map((item) => (
        <div key={item.id} style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          border: "1px solid #ddd",
          padding: "20px",
          margin: "20px 0",
          borderRadius: "10px"
        }}>

          <div>
            <h3>{item.name}</h3>
            <p>Price: ₹{item.price}</p>
            <p>Subtotal: ₹{item.price * item.quantity}</p>
          </div>

          <div>
            <button onClick={() => decreaseQty(item.id)}>-</button>
            <span style={{ margin: "0 10px" }}>{item.quantity}</span>
            <button onClick={() => increaseQty(item.id)}>+</button>
          </div>

          <button
            onClick={() => removeItem(item.id)}
            style={{
              backgroundColor: "red",
              color: "white",
              border: "none",
              padding: "8px 15px",
              borderRadius: "5px",
              cursor: "pointer"
            }}
          >
            Remove
          </button>

        </div>
      ))}

      <h2 style={{ textAlign: "right" }}>
        Total: ₹{totalAmount}
      </h2>

    </div>
  );
}

export default Cart;
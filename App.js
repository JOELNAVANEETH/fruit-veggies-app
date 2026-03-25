import React, { useState } from "react";
import ProductList from "./ProductList";
import Cart from "./Cart";

function App() {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  const placeOrder = () => {
    if (cartItems.length === 0) {
      alert("Cart is empty!");
      return;
    }
    alert(`Order placed for ${cartItems.length} item(s)!`);
    setCartItems([]);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Fruit Shop</h1>
      <ProductList addToCart={addToCart} />
      <Cart cartItems={cartItems} placeOrder={placeOrder} />
    </div>
  );
}

export default App;
import React from "react";

function Cart({ cart, placeOrder }) {
  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Cart</h2>

      {cart.length === 0 ? (
        <p>No items added yet</p>
      ) : (
        <>
          <ul>
            {cart.map((item, idx) => (
              <li key={idx}>{item.name}</li>
            ))}
          </ul>

          <button
            onClick={placeOrder}
            style={{
              marginTop: "10px",
              padding: "10px 20px",
              backgroundColor: "#4CAF50",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Place Order
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
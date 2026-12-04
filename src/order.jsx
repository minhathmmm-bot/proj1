import React, { useState } from "react";
import "./Order.css";

function Order() {
  const [cart, setCart] = useState([]);

  const products = [
    {
      id: 1,
      name: "Cappuccino",
      price: 150,
      image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500"
    },
    {
      id: 2,
      name: "Iced Latte",
      price: 170,
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500"
    },
    {
      id: 3,
      name: "Mocha",
      price: 200,
      image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=500"
    },
    {
      id: 4,
      name: "Espresso",
      price: 180,
      image: "Espresso.jpg"
    }
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div className="order-page">

      <div className="order-heading">
        <h1>Order Your Coffee</h1>
        <p>Your favourite coffee, just one click away.</p>
      </div>

      <div className="order-container">
        {products.map((product) => (
          <div className="order-card" key={product.id}>

            <img src={product.image} alt={product.name} />

            <div className="order-details">
              <h2>{product.name}</h2>
              <p>Freshly brewed coffee</p>

              <div className="order-bottom">
                <h3>₹{product.price}</h3>

                <button onClick={() => addToCart(product)}>
                  Add +
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

      <div className="cart-section">
        <h2>Your Cart 🛒</h2>
        <p>Total Items: {cart.length}</p>

        {cart.map((item, index) => (
          <p key={index}>
            {item.name} - ₹{item.price}
          </p>
        ))}

        <h3>
          Total: ₹{cart.reduce((sum, item) => sum + item.price, 0)}
        </h3>
      </div>

    </div>
  );
}

export default Order;
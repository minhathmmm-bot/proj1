import React from "react";
import "./Menu.css";

function Menu() {

  const coffees = [
    {
      name: "Caffè Latte",
      price: "₹180",
      description: "Smooth espresso with steamed milk.",
      image: "./CaffeLatte.jpg"
    },
    {
      name: "Cappuccino",
      price: "₹160",
      description: "Espresso with creamy milk foam.",
      image: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=500"
    },
    {
      name: "Americano",
      price: "₹140",
      description: "Rich espresso with hot water.",
      image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500"
    },
    {
      name: "Iced Latte",
      price: "₹170",
      description: "Cold and refreshing coffee.",
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500"
    },
    {
      name: "Caramel Frappe",
      price: "₹220",
      description: "Blended coffee with caramel.",
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500"
    },
    {
      name: "Mocha",
      price: "₹200",
      description: "Coffee mixed with rich chocolate.",
      image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=500"
    },
    {
      name: "Hot Chocolate",
      price: "₹270",
      description: "Rich hot chocolate topped with whipped cream and chocolate drizzle.",
      image: "./hotchocolate.jpg"
    },
    {
      name: "Espresso",
      price: "₹180",
      description: "A rich, bold shot of pure coffee with smooth crema.",
      image: "./Espresso.jpg"
    },
    {
      name: "Spanish Latte",
      price: "₹290",
      description: "A creamy espresso blended with sweet condensed milk.",
      image: "./spanishlatte.jpg"
    }
  ];

  return (
    <div className="menu-page">
      <div className="menu-heading">
        <h4>OUR MENU</h4>
        <h1>Coffee for Every Mood</h1>
        <p>
          Discover your favourite coffee
          from our special menu.
        </p>
      </div>

      <div className="menu-categories">
        <button>All</button>
        <button>Hot Coffee</button>
        <button>Iced Coffee</button>
        <button>Specials</button>
      </div>

      <div className="coffee-container">

        {coffees.map((coffee, index) => (
          <div className="coffee-card" key={index}>

            <img src={coffee.image} alt={coffee.name} />

            <div className="coffee-info">
              <h2>{coffee.name}</h2>

              <p>{coffee.description}</p>

              <div className="coffee-bottom">
                <h3>{coffee.price}</h3>
                <button>+</button>
              </div>
            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Menu;
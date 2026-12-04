import React from "react";
import "./Landing.css";
import { Link } from "react-router-dom";

function Landing() {
  return (
    <div className="landing">

      <div className="content">
        <h4>WELCOME TO BREWE</h4>

        <h1>
          Coffee Makes
          <br />
          Everything Better.
        </h1>

        <p>
          Start your day with the perfect cup of coffee.
          Freshly brewed, rich in flavour and made with love.
        </p>

        <button className="shop-btn">
          Explore Coffee
        </button>
      </div>

      <div className="image">
        <img
          src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800"
          alt="Coffee cup"
        />
      </div>

    </div>
  );
}

export default Landing;
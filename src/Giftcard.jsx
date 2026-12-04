import React from "react";
import "./Giftcard.css";

function Giftcard() {
  return (
    <div className="gift-page">
      <section className="gift-hero">
        <div className="gift-content">
          
          <h4>GIFT SOMETHING SPECIAL</h4>
          <h1>
            A Little Coffee,
            <br />
            A Lot of Love.
          </h1>

          <p>
            Share happiness with your loved ones.
            Give them the gift of their favourite
            coffee with Brewe gift cards.
          </p>

          <button>Explore Gift Cards →</button>
        </div>

        <div className="gift-image">
          <img
            src="https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?w=800"
            alt="Coffee gift"
          />
        </div>

      </section>
     
      <section className="gift-section">
        <h2>Choose Your Gift Card</h2>

        <p className="gift-subtitle">
          The perfect gift for every coffee lover.
        </p>

        <div className="gift-container">

          <div className="gift-card">
            <div className="card-design">
              <h3>☕ Brewe</h3>
              <h1>₹200</h1>
              <p>COFFEE GIFT CARD</p>
            </div>
            <h3>Classic Gift Card</h3>
            <p>A little treat for someone special.</p>
            <button>Buy Now</button>
          </div>

          <div className="gift-card">
            <div className="card-design card-two">
              <h3>☕ Brewe</h3>
              <h1>₹500</h1>
              <p>COFFEE GIFT CARD</p>
            </div>
            <h3>Premium Gift Card</h3>
            <p>More coffee, more happiness.</p>
            <button>Buy Now</button>
          </div>

          <div className="gift-card">
            <div className="card-design card-three">
              <h3>☕ Brewe</h3>
              <h1>₹1000</h1>
              <p>COFFEE GIFT CARD</p>
            </div>
            <h3>Special Gift Card</h3>
            <p>Make someone's day extra special.</p>
            <button>Buy Now</button>
          </div>

        </div>
      </section>

      <section className="gift-bottom">
        <h2>Good Coffee. Great Gifts.</h2>
        <p>
          Make every moment special with Brewe.
        </p>
      </section>

    </div>
  );
}

export default Giftcard;
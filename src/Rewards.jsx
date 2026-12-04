import React from "react";
import "./Rewards.css";

function Rewards() {
  return (
    <div className="rewards-page">
    <section className="rewards-hero">
      <div className="rewards-content">

        <h4>OUR REWARDS</h4>
         <h1>Sip. Earn. Enjoy.</h1>
          <p>
            Join our rewards program and get
            exclusive perks, discounts and more
            with every sip!
          </p>
       <button>Join Now →</button>
      </div>

   <div className="rewards-image">
          <img
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700"
            alt="Coffee rewards"
          />
        </div>

      </section>

      <section className="perks">

      <h2>Perks You'll Love</h2>

        <div className="perks-container">
          <div className="perk-card">
            <h1>🎁</h1>
            <h3>Earn Points</h3>
            <p>Get points with every purchase.</p>
          </div>

          <div className="perk-card">
            <h1>％</h1>
            <h3>Exclusive Discounts</h3>
            <p>Enjoy special offers just for you.</p>
          </div>

          <div className="perk-card">
            <h1>🎂</h1>
            <h3>Birthday Treats</h3>
            <p>Celebrate with a free drink!</p>
          </div>

          <div className="perk-card">
            <h1>⭐</h1>
            <h3>Member Perks</h3>
            <p>Get access to special surprises.</p>
          </div>

        </div>

      </section>

      <section className="join-banner">

        <h2>
          Ready to be a Brewe
          Rewards Member?
        </h2>

        <p>
          Sign up today and start earning
          rewards with every cup!
        </p>

        <button>Join Now →</button>

      </section>

    </div>
  );
}

export default Rewards;
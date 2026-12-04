import React, { useState } from "react";
import "./Store.css";

function Store() {

  const [search, setSearch] = useState("");

  const stores = [
    {
      name: "City Centre",
      location: "Downtown",
      time: "8:00 AM - 9:00 PM",
      image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=500"
    },
    {
      name: "Riverside Cafe",
      location: "Riverside",
      time: "8:00 AM - 10:00 PM",
      image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=500"
    },
    {
      name: "Market Street",
      location: "Market Street",
      time: "9:00 AM - 9:00 PM",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=500"
    }
  ];

  const filteredStores = stores.filter((store) =>
    store.name.toLowerCase().includes(search.toLowerCase()) ||
    store.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="store-page">

      <div className="store-heading">
        <h4>FIND A STORE</h4>

        <h1>Find Your Brewe</h1>

        <p>
          Your favourite coffee is closer
          than you think.
        </p>
      </div>

      <div className="store-search">
        <input
          type="text"
          placeholder="Enter store name or location"
          value={search}
          onChange={(e) => setSearch(e.target.value)}/>

        <button>Search</button>

      </div>

      <div className="store-layout">

        <div className="store-map">
          <h2>☕</h2>
          <h3>Explore Our Locations</h3>
          <p>Find your favourite coffee spot.</p>

          <div className="map-pins">
            
          </div>
        </div>

        <div className="store-container">

          {filteredStores.length > 0 ? (

            filteredStores.map((store, index) => (

              <div className="store-card" key={index}>

                <img
                  src={store.image}
                  alt={store.name}
                />

                <div className="store-info">

                  <h2>{store.name}</h2>

                  <p>📍 {store.location}</p>

                  <p>🕒 {store.time}</p>

                  <button>View Details →</button>

                </div>

              </div>

            ))

          ) : (

            <h3 className="no-store">
              No stores found!
            </h3>

          )}

        </div>

      </div>

      <div className="store-footer">
        <h2>Good Coffee. Good Vibes.</h2>
        <p>Visit us and enjoy every sip!</p>
      </div>

    </div>
  );
}

export default Store;
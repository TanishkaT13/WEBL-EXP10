import React from "react";

function Menu() {
  const items = [
    { name: "Pizza", price: "₹299" },
    { name: "Burger", price: "₹199" },
    { name: "Pasta", price: "₹249" },
    { name: "Cold Coffee", price: "₹149" }
  ];

  return (
    <section id="menu">
      <h2>Our Menu</h2>

      {items.map((item, index) => (
        <div key={index} className="card">
          <h3>{item.name}</h3>
          <p>{item.price}</p>
          <button>Order</button>
        </div>
      ))}
    </section>
  );
}

export default Menu;
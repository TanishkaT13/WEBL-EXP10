import React from "react";

function Header() {
  return (
    <header>
      <h2 style={{ color: "#c084fc" }}>🍽️ FoodieHub</h2>

      <nav>
        <a href="#menu">Menu</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

export default Header;
import React from "react";
import "./ShirtCard.css";
import { useNavigate } from "react-router-dom";

const shirts = [
  {
    title: "Tokyo Mist Jacket",
    price: 320,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
  },
  {
    title: "Urban Trek Sling",
    price: 300,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
  },
  {
    title: "Kyoto Lavender Shirt",
    price: 360,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f"
  },
  {
    title: "Black Sea Polo",
    price: 390,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?fit=crop"
  }
];

const ShirtCard = () => {
  const navigate = useNavigate();

  const goToOrder = () => {
    navigate("/order");
  };

  return (
    <div className="shirt-grid">
      {shirts.map((item, index) => (
        <div className="shirt-card" key={index}>
          <img src={item.image} alt={item.title} className="shirt-img" />

          <div className="shirt-info">
            <h3>{item.title}</h3>
            <p>${item.price}</p>

            <button className="bag-btn" onClick={goToOrder}>🛍️</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ShirtCard;
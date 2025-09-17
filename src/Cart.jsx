import React from "react";
import { Link } from "react-router-dom";
import "./Cart.css";

export default function Cart() {
  // Sample cart items with images
  const cartItems = [
    { 
      id: 1, 
      name: "Denim Shirt", 
      price: 1050, 
      image: "https://rukminim2.flixcart.com/image/612/612/xif0q/shirt/f/n/l/l-ssau25-csmssrt9719-campus-sutra-original-imahede77pcqvwp7.jpeg?q=70" 
    },
    { 
      id: 2, 
      name: "Frock Kids Dress", 
      price: 570, 
      image: "https://rukminim2.flixcart.com/image/612/612/xif0q/kids-dress/j/u/x/4-5-years-fk-45109-blue-aarika-original-imaheh48bnuqryga.jpeg?q=70" 
    },
    { 
      id: 3, 
      name: "kurti", 
      price: 250, 
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKOA2glV_f557rKLd2XbUQxiDZq7uS16OZ2Q&s" 
    }
  ];

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="page">
      <div className="cart-container">
        <h1 className="cart-title">Your Cart</h1>

        {cartItems.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.name} />
            <div className="item-details">
              <div className="item-name">{item.name}</div>
              <div className="item-price">₹{item.price}</div>
            </div>
            <button className="remove-btn">Remove</button>
          </div>
        ))}

        <div className="total">Total: ₹{total}</div>
        <button className="checkout-btn">Checkout</button>
        <Link to="/welcome" className="back-home">Back to Home</Link>
      </div>
    </div>
  );
}

import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "./CartContext";  // ✅ import context
import "./Women.css";  // Reuse same CSS

const products = [
  { id: 1, name: "Blue Kids Dress", img: "https://rukminim2.flixcart.com/image/612/612/xif0q/kids-dress/j/u/x/4-5-years-fk-45109-blue-aarika-original-imaheh48bnuqryga.jpeg?q=70", price: 640, oldPrice: 950, discount: "33% off" },
  { id: 2, name: "Pink Kids Dress", img: "https://rukminim2.flixcart.com/image/612/612/xif0q/kids-dress/k/r/z/6-7-years-pink-jugli-bag-wala-dresss-28-zartaj-original-imah9aaev8p4s5ap.jpeg?q=70", price: 720, oldPrice: 1200, discount: "40% off" },
  { id: 3, name: "Frock Kids Dress", img: "https://rukminim2.flixcart.com/image/612/612/xif0q/kids-dress/v/t/o/9-10-years-frock-copy-j-n-s-rozina-original-imahemhzysfg6q4e.jpeg?q=70", price: 1150, oldPrice: 2050, discount: "45% off" },
  { id: 4, name: "Stylish Kids Dress", img: "https://rukminim2.flixcart.com/image/612/612/xif0q/kids-dress/v/f/c/12-13-years-00m-mm-kolkata-garments-original-imahbr4yhyvjqkfk.jpeg?q=70", price: 530, oldPrice: 850, discount: "35% off" },
  { id: 5, name: "Printed Kids Dress", img: "https://rukminim2.flixcart.com/image/612/612/xif0q/kids-dress/4/l/f/2-3-years-bsy-print-afrin-fashion-original-imahdcebzfynjbaq.jpeg?q=70", price: 890, oldPrice: 1300, discount: "30% off" },
  { id: 6, name: "Striped Kids Dress", img: "https://rukminim2.flixcart.com/image/612/612/xif0q/kids-dress/o/g/9/6-7-years-bsy-stripe-afrin-fashion-original-imahdyhzvhufgcfx.jpeg?q=70", price: 1250, oldPrice: 2000, discount: "38% off" },
  { id: 7, name: "Maroon Kids Dress", img: "https://rukminim2.flixcart.com/image/612/612/xif0q/kids-dress/y/2/9/9-10-years-fdgdrs00132-mrn-fashion-dream-original-imah2kpsshzeua3z.jpeg?q=70", price: 640, oldPrice: 1000, discount: "36% off" },
  { id: 8, name: "Rozina Kids Dress", img: "https://rukminim2.flixcart.com/image/612/612/xif0q/kids-dress/a/y/c/9-10-years-frock-copy-j-n-s-rozina-original-imahdbaaybhgmxhm.jpeg?q=70", price: 1450, oldPrice: 2200, discount: "34% off" },
  { id: 9, name: "Net Maxi Dress", img: "https://rukminim2.flixcart.com/image/612/612/xif0q/kids-dress/z/k/t/6-7-years-net-maxi-dress-ufb-original-imagsb577tbgftsk.jpeg?q=70", price: 720, oldPrice: 1150, discount: "37% off" },
  { id: 10, name: "Fashion Dream Kids Dress", img: "https://rukminim2.flixcart.com/image/612/612/xif0q/kids-dress/f/i/k/7-8-years-fdgdrs00106-owt-fashion-dream-original-imahf89vrmj9mhgh.jpeg?q=70", price: 950, oldPrice: 1500, discount: "37% off" },
  { id: 11, name: "ITC Fashion Kids Dress", img: "https://rukminim2.flixcart.com/image/612/612/xif0q/kids-dress/y/8/1/5-6-years-472-itc-fashion-original-imahffzsnzmggg7p.jpeg?q=70", price: 1190, oldPrice: 1800, discount: "34% off" },
  { id: 12, name: "Cute Pink Dress", img: "https://rukminim2.flixcart.com/image/612/612/xif0q/kids-dress/y/x/4/18-24-months-472-itc-fashion-original-imahffzshteaahsc.jpeg?q=70", price: 1380, oldPrice: 2100, discount: "34% off" },
  { id: 13, name: "Purple Kids Dress", img: "https://rukminim2.flixcart.com/image/612/612/xif0q/kids-dress/e/y/y/10-11-years-1350-perpel-desing-bazar-original-imah7a3knqbjqcyh.jpeg?q=70", price: 860, oldPrice: 1300, discount: "34% off" },
  { id: 14, name: "Stylish Frock Dress", img: "https://rukminim2.flixcart.com/image/612/612/xif0q/kids-dress/u/a/t/7-8-years-472-itc-fashion-original-imahffzsxyw88zej.jpeg?q=70", price: 990, oldPrice: 1500, discount: "34% off" },
  { id: 15, name: "Funnyboo Kids Dress", img: "https://rukminim2.flixcart.com/image/612/612/xif0q/kids-dress/a/l/5/3-4-years-sut-funnyboo-original-imahacwhgz3yqnrz.jpeg?q=70", price: 780, oldPrice: 1200, discount: "35% off" },
  { id: 16, name: "Mustard Kids Dress", img: "https://rukminim2.flixcart.com/image/612/612/xif0q/kids-dress/x/f/4/9-10-years-cpgl0097-mustard-chandrika-lifestyle-original-imahc6k7gvvdsz3f.jpeg?q=70", price: 720, oldPrice: 1100, discount: "34% off" },
  { id: 17, name: "Katalyn Kids Dress", img: "https://rukminim2.flixcart.com/image/612/612/xif0q/kids-dress/r/b/b/11-12-years-kat-k-m-1-katalyn-original-imahcnyzpk2vh32b.jpeg?q=70", price: 840, oldPrice: 1300, discount: "35% off" },
  { id: 18, name: "Bisal Kids Dress", img: "https://rukminim2.flixcart.com/image/612/612/xif0q/kids-dress/t/b/e/4-5-years-130-frock-bisal-original-imagxhkxgnxfzdst.jpeg?q=70", price: 740, oldPrice: 1130, discount: "35% off" },
];
export default function Kids() {
  const { addToCart } = useContext(CartContext); // ✅ use addToCart

  return (
    <>
      {/* Navigation Bar */}
      <nav className="navbar">
        <Link to="/women">Women</Link>
        <Link to="/men">Men</Link>
        <Link to="/kids">Kids</Link>
        <Link to="/cart">Cart</Link>
      </nav>

      {/* Product Grid */}
      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.img} alt={product.name} />
            <h3>{product.name}</h3>
            <p className="price">
              ₹{product.price}{" "}
              <span className="old-price">₹{product.oldPrice}</span>{" "}
              <span className="discount">{product.discount}</span>
            </p>
            <button className="btn add" onClick={() => addToCart(product)}>Add to Cart</button>
            <button className="btn buy">Buy Now</button>
          </div>
        ))}
      </div>

      {/* Back to Home */}
      <Link to="/welcome" className="back-link">← Back to Home</Link>
    </>
  );
}

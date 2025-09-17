import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "./CartContext";   // ✅ import
import "./Men.css";

const products = [ /* your product array here */
   { id: 1, name: "Stylish Shirt", img: "https://images.meesho.com/images/products/69218783/futyz_512.webp?width=512", price: 850, oldPrice: 1300, discount: "35% off" },
  { id: 2, name: "Casual Shirt", img: "https://rukminim2.flixcart.com/image/612/612/xif0q/shirt/f/n/l/l-ssau25-csmssrt9719-campus-sutra-original-imahede77pcqvwp7.jpeg?q=70", price: 920, oldPrice: 1500, discount: "39% off" },
  { id: 3, name: "Denim Shirt", img: "https://rukminim2.flixcart.com/image/612/612/xif0q/shirt/y/g/o/m-kcsh-mm-110-nb-fubar-original-imah4zemfpgarc98.jpeg?q=70", price: 1050, oldPrice: 1700, discount: "38% off" },
  { id: 4, name: "Campus Sutra Shirt", img: "https://rukminim2.flixcart.com/image/612/612/xif0q/shirt/a/t/r/m-ssau25-csmssrt9374-campus-sutra-original-imahede5wpw3aw96.jpeg?q=70", price: 880, oldPrice: 1400, discount: "37% off" },
  { id: 5, name: "Grey Trendz Shirt", img: "https://rukminim2.flixcart.com/image/612/612/xif0q/shirt/y/m/q/xl-lustr-grey-ethnic-trendz-original-imahdg6yukwzheym.jpeg?q=70", price: 990, oldPrice: 1600, discount: "38% off" },
  { id: 6, name: "Maroon Beige Shirt", img: "https://rukminim2.flixcart.com/image/612/612/k5vcya80/shirt/5/y/d/xxl-0219-sh01-22-maroon-beige-the-indian-garage-co-original-imafzghfqfzy55fg.jpeg?q=70", price: 1150, oldPrice: 1900, discount: "39% off" },
  { id: 7, name: "Fubar Shirt", img: "https://rukminim2.flixcart.com/image/612/612/xif0q/shirt/k/n/x/l-kcsh-mln-1647-fubar-original-imagpx4d6chfvzyz.jpeg?q=70", price: 890, oldPrice: 1450, discount: "38% off" },
  { id: 8, name: "Trendy Shirt", img: "https://rukminim2.flixcart.com/image/612/612/xif0q/shirt/o/x/a/xxl-1122-shdctwyd-03-02-the-indian-garage-co-original-imagmnrgjj8gy5dg.jpeg?q=70", price: 940, oldPrice: 1500, discount: "37% off" },
  { id: 9, name: "Vebnor Shirt", img: "https://rukminim2.flixcart.com/image/612/612/xif0q/shirt/n/k/f/xl-st123-vebnor-original-imahee9tfay2dp5n.jpeg?q=70", price: 760, oldPrice: 1200, discount: "36% off" },
  { id: 10, name: "Park Avenue Shirt", img: "https://rukminim2.flixcart.com/image/612/612/xif0q/shirt/x/8/f/42-pmsx18250-b8-park-avenue-original-imahfyg94ruqkhhx.jpeg?q=70", price: 1450, oldPrice: 2200, discount: "34% off" }
 ];

export default function Men() {
  const { addToCart } = useContext(CartContext);   // ✅ get addToCart

  return (
    <>
      <nav className="navbar">
        <Link to="/women">Women</Link>
        <Link to="/men">Men</Link>
        <Link to="/kids">Kids</Link>
        <Link to="/cart">Cart</Link>
      </nav>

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

      <Link to="/welcome" className="back-link">← Back to Home</Link>
    </>
  );
}

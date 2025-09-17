import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "./CartContext";  // ✅ import context
import "./Women.css";

const products = [
  { id: 1, name: "Cotton Kurti", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKOA2glV_f557rKLd2XbUQxiDZq7uS16OZ2Q&s", price: 740, oldPrice: 1130, discount: "35% off" },
  { id: 2, name: "Rayon Kurti", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXm-oZJ6er_j9DwnCBR-XDWh-rhzRgnv9PF3V5qbwr29vOTo4lOJLlNMOqyIAYtNbBTAQ&usqp=CAU", price: 720, oldPrice: 1200, discount: "40% off" },
  { id: 3, name: "Embroidered Kurti", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbBtqBRf3IJXX2_1wq6fxuhJNnxvDR7-hbztK5E1jpkkmElUmrJA-k6MTL-VKv7DN0zAc&usqp=CAU", price: 1150, oldPrice: 2050, discount: "45% off" },
  { id: 4, name: "Casual Kurti", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXV5xyrReOWoj0XxcgBIBe_WLlhfzvWFFfx0BdRTjySGp_pCwpE8rMoYOKk6cKzBz8qd0&usqp=CAU", price: 530, oldPrice: 850, discount: "35% off" },
  { id: 5, name: "Trendy Kurti", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYcmriG6oTolCoDug0ki5m50tffANYvQp6fw&s", price: 890, oldPrice: 1300, discount: "30% off" },
  { id: 6, name: "Party Wear Kurti", img: "https://i.pinimg.com/236x/3d/91/3f/3d913f2f88f2930641c8f5a240e1c37f.jpg", price: 1250, oldPrice: 2000, discount: "38% off" },
  { id: 7, name: "Printed Kurti", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkmDJhuFaVRLLazd9QEaBuNILoN1rH_1WyXw&s", price: 640, oldPrice: 1000, discount: "36% off" },
  { id: 8, name: "Designer Kurti", img: "https://images.meesho.com/images/products/49680181/xocnm_512.webp?width=512", price: 1450, oldPrice: 2200, discount: "34% off" },
  { id: 9, name: "Simple Cotton Kurti", img: "https://aapnam.com/wp-content/uploads/2020/12/SBS-Aarohi-2-1-5-768x1024-1.jpg", price: 720, oldPrice: 1150, discount: "37% off" },
  { id: 10, name: "Comfort Cotton Kurti", img: "https://5.imimg.com/data5/SELLER/Default/2022/12/RN/JT/QC/41101389/launching-new-designer-comfort-simple-cotton-kurti-wholesale-lowest-price-indian-ethnic-garment-8--500x500.jpg", price: 950, oldPrice: 1500, discount: "37% off" },
  { id: 11, name: "Elegant Kurti", img: "https://sarangcollection.com/cdn/shop/products/image_ecc5da28-e58d-4ded-b953-0488d077aeb4.jpg?v=1667586953", price: 1190, oldPrice: 1800, discount: "34% off" },
  { id: 12, name: "Mirror Embroidered Kurti", img: "https://images.cbazaar.com/images/yellow-cotton-embroidered-mirror-embossed-simple-kurti-for-women-krsacy7434-u.jpg", price: 1380, oldPrice: 2100, discount: "34% off" },
  { id: 13, name: "Pink Stylish Kurti", img: "https://5.imimg.com/data5/SELLER/Default/2023/7/324344113/AN/SW/YA/140219455/lurex-pink-500x500.jpg", price: 860, oldPrice: 1300, discount: "34% off" },
  { id: 14, name: "Black Modern Kurti", img: "https://assets.ajio.com/medias/sys_master/root/20240726/KZD4/66a318626f60443f31bcc476/-473Wx593H-463035866-black-MODEL2.jpg", price: 990, oldPrice: 1500, discount: "34% off" },
  { id: 15, name: "Trendy Printed Kurti", img: "https://images.meesho.com/images/products/400987203/wnnkh_128.webp", price: 780, oldPrice: 1200, discount: "35% off" },
  { id: 16, name: "Casual Cotton Kurti", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAp5O8RlKG87dptuUZ41M_V9cenYgfR1mf4gpNiYyRSygGo-2HcQuFdQIeIg40SD4_DAQ&usqp=CAU", price: 720, oldPrice: 1100, discount: "34% off" },
  { id: 17, name: "Floral Kurti", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVUN8eYnd5nN1cqQHaYaksyN7jxhcMFNnNAhh4kukWF-2atOYsCauvfY9mdRx3lB2jTko&usqp=CAU", price: 840, oldPrice: 1300, discount: "35% off" }
];

export default function Women() {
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

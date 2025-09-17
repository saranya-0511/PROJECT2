import React from "react";
import { useLocation, Link } from "react-router-dom";
import "./App.css";

export default function Welcome() {
  const location = useLocation();
  const userName = location.state?.userName || "Guest";
  const isLogin = location.state?.isLogin;

  const categories = [
    { name: "Women", link: "/women" },
    { name: "Men", link: "/men" },
    { name: "Kids", link: "/kids" },
    { name: "Welcome", link: "/welcome" },
    { name: "Cart", link: "/cart" }
  ];

  const bannerImages = [
    "https://img.freepik.com/premium-vector/online-shopping-with-3d-illustration-shopping-supplies_269039-855.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfYv6ZriNXV9rvV8d86WumLzdQphQjqaUNRw&s",
    "https://img.freepik.com/free-psd/gradient-sales-template-design_23-2151082052.jpg?semt=ais_hybrid&w=740&q=80",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIi1ZSUJPQ1VZUn06FatHlUDyy5IaDnTZ-vWAgDp34_nwn9OcYrGUYiGfM4T1pFEib5Q4&usqp=CAU"
  ];

  const fashionProducts = [
    { name: "Women Dress", img: "https://images.meesho.com/images/products/166206764/ze20e_512.webp?width=512" },
    { name: "Men Shirt", img: "https://5.imimg.com/data5/PX/KR/QB/SELLER-13616472/1004-af-008979-red-8-500x500.jpg" },
    { name: "Kids Frock", img: "https://rukminim2.flixcart.com/image/448/538/xif0q/kids-dress/v/t/o/9-10-years-frock-copy-j-n-s-rozina-original-imahemhzysfg6q4e.jpeg?q=90&crop=false" },
    { name: "Kurti", img: "https://images.meesho.com/images/products/405958802/czskt_512.webp?width=512" },
    
    { name: "Stylish Shirt", img: "https://images.meesho.com/images/products/69218783/futyz_512.webp?width=512" },
    {name: "Trendy Shirt", img: "https://rukminim2.flixcart.com/image/612/612/xif0q/shirt/o/x/a/xxl-1122-shdctwyd-03-02-the-indian-garage-co-original-imagmnrgjj8gy5dg.jpeg?q=70"},
    { name: "Net Maxi Dress", img: "https://rukminim2.flixcart.com/image/612/612/xif0q/kids-dress/z/k/t/6-7-years-net-maxi-dress-ufb-original-imagsb577tbgftsk.jpeg?q=70"},
    {name: "Katalyn Kids Dress", img: "https://rukminim2.flixcart.com/image/612/612/xif0q/kids-dress/r/b/b/11-12-years-kat-k-m-1-katalyn-original-imahcnyzpk2vh32b.jpeg?q=70"},
    {name: "Black Modern Kurti", img: "https://assets.ajio.com/medias/sys_master/root/20240726/KZD4/66a318626f60443f31bcc476/-473Wx593H-463035866-black-MODEL2.jpg"}

  ];


  return (
    <div className="welcome-page">
      {/* Top Nav Bar */}
      <div className="nav-links-top">
        {categories.map((cat, i) => (
          <Link key={i} to={cat.link}>{cat.name}</Link>
        ))}
      </div>

      {/* Welcome Title */}
      <h1 className="welcome-title">Welcome, {userName}!</h1>
      <p className="welcome-subtitle">
        You have successfully {isLogin ? "logged in" : "signed up"}.
      </p>

      {/* Banner Carousel */}
      <div className="banner-carousel">
        {bannerImages.map((img, i) => (
          <img key={i} src={img} alt={`Banner ${i}`} />
        ))}
      </div>

      {/* Fashion Section */}
      <div className="section">
        <h2>Best of Fashion</h2>
        <div className="product-row">
          {fashionProducts.map((item, i) => (
            <div key={i} className="product-card">
              <img src={item.img} alt={item.name} />
              <p>{item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

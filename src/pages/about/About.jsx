import React from "react";

export default function About() {
  return (
    <div>
      <div className="top">
        <div className="left">
          <i class="fa-solid fa-phone"></i>
          <span>+91 8374902234</span>
        </div>
        <div className="right">
          <i class="fa-brands fa-facebook-f"></i>
          <i class="fa-brands fa-instagram"></i>
          <i class="fa-brands fa-linkedin-in"></i>
          <i class="fa-brands fa-twitter"></i>
          <i class="fa-solid fa-b"></i>
        </div>
      </div>
      <div className="middle">
        <div className="circle"></div>
        <div className="input-wrap">
          <input type="text" placeholder="Search Book" />
          <i class="fa-solid fa-magnifying-glass"></i>
        </div>
        <div className="icon-wrap">
          <div className="box">
            <i class="fa-solid fa-circle-user"></i>
            <h2>Account</h2>
          </div>
          <div className="stick"></div>
          <div className="box">
            <i class="fa-solid fa-bag-shopping"></i>
            <h2>Cart:(0$)</h2>
          </div>
          <div className="stick"></div>
          <div className="box">
            <i class="fa-regular fa-heart"></i>
            <h2>Wishlist</h2>
          </div>
        </div>
      </div>
    </div>
  );
}

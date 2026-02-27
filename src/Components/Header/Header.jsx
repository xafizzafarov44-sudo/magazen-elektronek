import React, { useState, useContext } from "react";
import "./Header.css";
import {
  FaSearch, FaHeart, FaUser, FaShoppingCart, FaTrashAlt,
  FaTwitter, FaFacebook, FaPinterestP, FaReddit, FaYoutube, FaInstagram
} from "react-icons/fa";
import { CartContext } from "../../context/CartContext";

const Header = () => {
  const { wishlist = [], cart = [], addToWishlist } = useContext(CartContext);
  const [showWishlist, setShowWishlist] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price || 0), 0);

  return (
    <header className="header">
      <div className="container">

        {/* Top info + Social media */}
        <div className="header__top">
          <div className="header__box">
            <div className="header__box1">
              <p className="header__text">Welcome to Clicon online eCommerce store.</p>
            </div>
            <div className="header__box1">
              <p className="header__text1">Follow us:</p>
            </div>
            <div className="header__box1">
              <FaTwitter className="icons" size={22} color="#ffffff" />
              <FaFacebook className="icons" size={22} color="#ffffff" />
              <FaPinterestP className="icons" size={22} color="#ffffff" />
              <FaReddit className="icons" size={22} color="#ffffff" />
              <FaYoutube className="icons" size={22} color="#ffffff" />
              <FaInstagram className="icons" size={22} color="#ffffff" />
            </div>
          </div>
          <hr />
        </div>

        {/* Main Header */}
        <div className="header-container">
          <div className="main-header">
            <h2 className="logo">CLICON</h2>

            <div className="search-box">
              <input type="text" placeholder="Search for anything..." />
              <FaSearch />
            </div>

            <div className="icons">
              {/* Wishlist */}
              <div className="icon" onClick={() => setShowWishlist(!showWishlist)}>
                <FaHeart />
                {wishlist?.length > 0 && <span className="count">{wishlist.length}</span>}
                {showWishlist && (
                  <div className="popup">
                    {wishlist.length === 0 ? (
                      <p>Your wishlist is empty.</p>
                    ) : (
                      wishlist.map((item) => (
                        <div className="popup-item" key={item.id}>
                          <img src={item.image} alt={item.title} />
                          <span>{item.title}</span>
                          <FaTrashAlt onClick={() => addToWishlist(item)} className="delete-icon" />
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>

              {/* Cart */}
              <div className="icon" onClick={() => setShowCart(!showCart)}>
                <FaShoppingCart />
                {cart?.length > 0 && <span className="count">{cart.length}</span>}
                {showCart && (
                  <div className="popup">
                    {cart.length === 0 ? (
                      <p>Your cart is empty.</p>
                    ) : (
                      <>
                        {cart.map((item) => (
                          <div className="popup-item" key={item.id}>
                            <img src={item.image} alt={item.title} />
                            <span>{item.title}</span>
                          </div>
                        ))}
                        <hr />
                        <div className="popup-total">
                          <span>Total:</span>
                          <span>${totalPrice.toFixed(2)}</span>
                        </div>
                        <button className="checkout-btn">Checkout</button>
                      </>
                    )}
                  </div>
                )}
              </div>

              <FaUser />
            </div>
          </div>
        </div>

      </div>
    </header>
  );
};

export default Header;

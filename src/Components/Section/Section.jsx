import React, { useContext } from "react";
import "./Section.css";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { CartContext } from "../../context/CartContext";

import rasm1 from "./images/rasim1.png";
import rasm2 from "./images/rasim2.png";
import rasm3 from "./images/rasim3.png";
import rasm4 from "./images/rasim4.png";
import rasm5 from "./images/rasim5.png";
import rasm6 from "./images/rasim6.png";
import rasm7 from "./images/rasim7.png";
import rasm8 from "./images/rasim8.png";
import rasm9 from "./images/rasim9.png";


const products = [
  { id: 1, title: "Xbox Series S - 512GB SSD Console with Wireless Controller - EU Versio...", price: 442, oldPrice: 865, image: rasm1 },
  { id: 2, title: "Bose Sport Earbuds - Wireless Earphones - Bluetooth In Ear...", price: 230, image: rasm2 },
  { id: 3, title: "Simple Mobile 4G LTE Prepaid Smartphone", price: 220, image: rasm3 },
  { id: 4, title: "4K UHD LED Smart TV with Chromecast Built-in", price: 865, image: rasm4 },
  { id: 5, title: "Sony DSCHX8 High Zoom Point & Shoot Camera", price: 1200, image: rasm5 },
  { id: 6, title: "Dell Optiplex 7000x7480 All-in-One Computer Monitor", price: 299, image: rasm6 },
  { id: 7, title: "Portable Wshing Machine, 11lbs capacity Model 18NMFIAM", price: 70, image: rasm7 },
  { id: 8, title: "2-Barrel Carburetor Carb 2100 Engine Increase Horsepower", price: 160, image: rasm8 },
  { id: 9, title: "JBL FLIP 4 - Waterproof Portable Bluetooth Speaker - Black", price: 250, image: rasm9 },
];

const Section = () => {
  const { wishlist, addToWishlist, addToCart } = useContext(CartContext);

  return (
    <section className="section">
      <div className="container box">
        {products.map((product) => {
          const isWishlisted = wishlist.find(item => Number(item.id) === Number(product.id));
          return (
            <div className="card" key={product.id}>
                <img src={product.image} alt={product.title} />
                <h3>{product.title}</h3>
                <p>
                ${product.price}
                {product.oldPrice && (
                    <span className="old-price">${product.oldPrice}</span>
                )}
                </p>
                <div className="actions">
                <button
                  className={isWishlisted ? "active" : ""}
                  onClick={() => addToWishlist(product)}
                >
                  <FaHeart />
                </button>
                <button onClick={() => addToCart(product)}>
                  <FaShoppingCart />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Section;
import React, { useContext } from 'react'
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { CartContext } from "../../context/CartContext";
import "./Naw.css";


import rasm1 from "./images/image1.png";
import rasm2 from "./images/image2.png";
import rasm3 from "./images/image3.png";
import rasm4 from "./images/image4.png";
import rasm5 from "./images/image5.png";
import rasm6 from "./images/image6.png";

const products = [
  { id: 1, title: "Computer & Laptop", image: rasm1 },
  { id: 2, title: "SmartPhone", image: rasm2 },
  { id: 3, title: "Headphones", image: rasm3 },
  { id: 4, title: "Accessories", image: rasm4 },
  { id: 5, title: "Camera & Photo", image: rasm5 },
  { id: 6, title: "TV & Homes", image: rasm6 },
];

const Naw = () => {
  const { wishlist, addToWishlist, addToCart } = useContext(CartContext);

  return (
    <section className="section1">
      <div className="container">
        <h1 className='naw__title'>Shop with Categorys</h1>
        <div className="box">
          {products.map((product) => {
            const isWishlisted = wishlist.find(
              item => Number(item.id) === Number(product.id)
            );

            return (
              <div className="card1" key={product.id}>
                <img src={product.image} alt={product.title} />
                <h3>{product.title}</h3>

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
      </div>
    </section>
  );
};

export default Naw;

import React, { useState } from "react";
import { FaHeart, FaShoppingBag } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const Productcard = ({ product }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);

  const toggleWishlist = () => {
    setIsWishlisted(!isWishlisted);
  };

  // Badge check
  const badge = product.discount
    ? `${product.discount}% OFF`
    : product.badgeText
    ? product.badgeText
    : null;

  return (
    <div className="custom-product-card">
      {/* Badge */}
      {badge && <div className="product-badge">{badge}</div>}

      {/* Image */}
      <div className="custom-product-image-container">
        <NavLink to="/productDetail">
          <img src={product.image1} alt={product.title} className="main-img" />
        </NavLink>

        {/* Icons (only appear on hover) */}
        <div className="custom-icons">
          <FaHeart
            className={`icon heart-icon ${isWishlisted ? "red" : ""}`}
            onClick={toggleWishlist}
          />
          <FaShoppingBag className="icon cart-icon" />
        </div>
      </div>

      {/* Product Info */}
      <div className="custom-product-info">
        <h5>{product.title}</h5>
        <p>₹{product.price}</p>
      </div>
    </div>
  );
};

export default Productcard;

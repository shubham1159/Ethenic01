import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
const ProductDetail = () => {
  const product = {
    brand: "Kotty",
    price: 246,
    originalPrice: 1299,
    discount: "81% OFF",
    rating: 4.2,
    reviews: 722,
    sizes: ["S", "M", "L", "XL"],
    images: [
      "/assets/video/hero01.jpg",
      "/assets/video/hero02.jpg",
      "/assets/video/hero06.jpg",
      "/assets/video/hero04.jpg",
    ],
  };

  const [selectedSize, setSelectedSize] = useState(null);
  const [wishlist, setWishlist] = useState(false);
  const navigate = useNavigate();
  return (
    <div className="product-detail-page container">
      <div className="product-detail-wrapper">
        {/* LEFT SIDE - IMAGE GRID */}
        <div className="product-images-grid">
          {product.images.map((img, index) => (
            <div key={index} className="grid-image-box">
              <img src={img} alt={`product-${index}`} />
            </div>
          ))}
        </div>

        {/* RIGHT SIDE - PRODUCT INFO */}
        <div className="product-info">
          <h2 className="brand">{product.brand}</h2>
          <p className="title">{product.title}</p>
          <p className="rating">
            {product.rating} | {product.reviews} Ratings
          </p>

          {/* PRICE */}
          <div className="price">
            <span className="discounted">₹{product.price}</span>
            <span className="original">₹{product.originalPrice}</span>
            <span className="discount">({product.discount})</span>
          </div>

          {/* SIZE */}
          <div className="sizes">
            <h6>SELECT SIZE</h6>
            <div className="size-options">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  className={selectedSize === size ? "active" : ""}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="actions">
            <button className="btn add-to-bag" style={{background: 'black', color: "white"}} onClick={()=>navigate('/myCart')}>ADD TO BAG</button>
            <button
              className={`btn wishlist border bordered ${wishlist ? "active" : ""}`}
              onClick={() => setWishlist(!wishlist)}
              
            >
              {wishlist ? "♥ WISHLISTED" : "♡ WISHLIST"}
            </button>
          </div>

          {/* DELIVERY */}
          <div className="delivery">
            <h6>DELIVERY OPTIONS</h6>
            <input type="text" placeholder="Enter pincode" />
            <button>Check</button>
            <small>100% Original Products</small>
            <small>Pay on delivery might be available</small>
            <small>Easy returns & exchanges</small>
          </div>

          {/* OFFERS */}
          <div className="offers">
            <h5>BEST OFFERS</h5>
            <ul>
              <li>10% Discount on ICICI Bank Cards</li>
              <li>10% Discount on HDFC Bank Cards</li>
              <li>7.5% Discount on Myntra Kotak Card</li>
            </ul>
          </div>

          {/* PRODUCT DETAILS */}
          <div className="details">
            <h5>PRODUCT DETAILS</h5>
            <p>Multicoloured regular shirt-style top</p>
            <ul>
              <li>Abstract print</li>
              <li>V-neck, sleeveless</li>
              <li>Satin material</li>
              <li>Machine Wash</li>
            </ul>
          </div>

          {/* REVIEWS */}
          <div className="reviews">
            <h5>Ratings & Reviews</h5>
            <p>⭐ 4.2 | 722 Ratings</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

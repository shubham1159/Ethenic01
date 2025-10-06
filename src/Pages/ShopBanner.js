import React from "react";

const ShopBanner = () => {
  return (
    
    <div className="custom-luxury-banner">
    {/* Left Image */}
    <div className="custom-banner-image" data-aos="zoom-in">
      <img src="/assets/products/hero/hero-img-02.webp" alt="Traditional Ethnic Wear" />
    </div>

    {/* Right Text Content */}
    <div className="custom-banner-text">
      <p
        className="custom-banner-subtitle"
        data-aos="fade-left"
        data-aos-delay="200"
      >
        ROYAL BANARASI SILK
      </p>
      <h1
        className="custom-banner-title"
        data-aos="fade-left"
        data-aos-delay="400"
      >
        HANDWOVEN PURE SILK SAREES
      </h1>
      <p
        className="custom-banner-desc"
        data-aos="fade-left"
        data-aos-delay="600"
      >
        Experience the grandeur of authentic Banarasi silk sarees, crafted by 
        master weavers from Varanasi. Each piece tells a story of traditional 
        craftsmanship and royal heritage.
      </p>
      <button
        className="custom-banner-btn"
        data-aos="fade-left"
        data-aos-delay="800"
      >
        SHOP COLLECTION
      </button>
    </div>
  </div>
  );
};

export default ShopBanner;
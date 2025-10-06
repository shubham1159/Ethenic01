import React from "react";
import Productcard from "./Productcard"; // Make sure path is correct
import NewsLetter from "./NewsLetter";
import ProductList from "./HotProducts";
import ShopBanner from "./ShopBanner";

const sampleProducts = [
  {
    image1: "/assets/products/cat02.jpg",
    title: "Royal Mughal Attar",
    price: 2499,
    badgeText: "TRADITIONAL"
  },
  {
    image1: "/assets/products/prod01.jpg",
    title: "Sandalwood Essence",
    price: 1899,
    badgeText: "PURE"

  },
  {
    image1: "/assets/products/prod02.jpg",
    title: "Kashmiri Saffron",
    price: 3299,
    badgeText: "PREMIUM"

  },
  {
    image1: "/assets/products/prod03.jpg",
    title: "Temple Flowers",
    price: 2799,
    badgeText: "DIVINE"

  }, {
    image1: "/assets/products/cat02.jpg",
    title: "Rajwadi Ittar",
    price: 2999,
    badgeText: "ROYAL"
  },
  {
    image1: "/assets/products/prod01.jpg",
    title: "Chandan Dhoop",
    price: 1599,
    badgeText: "SPIRITUAL"

  },
  {
    image1: "/assets/products/prod02.jpg",
    title: "Himalayan Herbs",
    price: 3699,
    badgeText: "AYURVEDIC"

  },
  {
    image1: "/assets/products/prod03.jpg",
    title: "Jasmine Blooms",
    price: 2199,
    badgeText: "FLORAL"

  },{
    image1: "/assets/products/cat02.jpg",
    title: "Traditional Oud",
    price: 4199,
    badgeText: "LUXURY"
  },
  {
    image1: "/assets/products/prod01.jpg",
    title: "Rose Mughlai",
    price: 1999,
    badgeText: "CLASSIC"

  },
  {
    image1: "/assets/products/prod02.jpg",
    title: "Spice Market",
    price: 2899,
    badgeText: "EXOTIC"

  },
  {
    image1: "/assets/products/prod03.jpg",
    title: "Sacred Incense",
    price: 1799,
    badgeText: "AUTHENTIC"

  }, {
    image1: "/assets/products/cat02.jpg",
    title: "Herbal Elixir",
    price: 2399,
    badgeText: "NATURAL"
  },
  {
    image1: "/assets/products/prod01.jpg",
    title: "Festival Fragrance",
    price: 2699,
    badgeText: "SEASONAL"

  },
  {
    image1: "/assets/products/prod02.jpg",
    title: "Royal Amber",
    price: 3499,
    badgeText: "REGAL"

  },
  {
    image1: "/assets/products/prod03.jpg",
    title: "Mysore Sandal",
    price: 3899,
    badgeText: "HERITAGE"

  },    
];

const ShopPage = () => {
  return (
    <div className="shop-page mt-5">
    {/* Hero Section */}
    <div className="shop-hero">
      <img
        src="/assets/products/cta-banner/cta-banner-img-02.webp"
        alt="Shop Banner"
        className="hero-image"
      />
      <div className="hero-text" data-aos="fade-left">
        <h1>Discover Traditional Scents</h1>
        <p>Experience the rich heritage of authentic Indian fragrances</p>
      </div>
    </div>

    {/* Paragraph Below Image */}
    <div className="shop-description container" data-aos="fade-up">
      <p>
        Our traditional fragrances are crafted using ancient recipes passed down through generations. 
        Each scent tells a story of Indian culture, spirituality, and royal heritage — made with 
        pure natural ingredients and traditional methods for an authentic experience.
      </p>
    </div>

    {/* Product Grid */}
    <h1 className="text-center mb-4" data-aos="fade-up">
      OUR TRADITIONAL PRODUCTS
    </h1>
    <div className="product-grid container">
      {sampleProducts.map((product, index) => (
        <div data-aos="fade-up" data-aos-delay={(index % 4) * 100}
        key={index}>
          <Productcard product={product} />
        </div>
      ))}
    </div>
    <ShopBanner/>
    <ProductList/>

    <NewsLetter />
  </div>
  );
};

export default ShopPage;
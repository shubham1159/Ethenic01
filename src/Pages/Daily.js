import React, { useEffect } from "react";
import Productcard from "./Productcard";
import AOS from "aos";
import "aos/dist/aos.css";

const products = [
  {
    image1: "/assets/products/cat02.jpg",
    title: "Amber Essence",
    price: 3499,
    badgeText: "HOT DEALS"
  },
  {
    image1: "/assets/products/prod01.jpg",
    title: "Velvet Bloom",
    price: 2899,
    badgeText: "HOT DEALS"

  },
  {
    image1: "/assets/products/prod02.jpg",
    title: "Ocean Noir",
    price: 3999,
    badgeText: "HOT DEALS"

  },
  {
    image1: "/assets/products/prod03.jpg",
    title: "Golden Oud",
    price: 4699,
    badgeText: "HOT DEALS"

  }, {
    image1: "/assets/products/cat02.jpg",
    title: "Amber Essence",
    price: 3499,
    badgeText: "HOT DEALS"
  },
  {
    image1: "/assets/products/prod01.jpg",
    title: "Velvet Bloom",
    price: 2899,
    badgeText: "HOT DEALS"

  },
  {
    image1: "/assets/products/prod02.jpg",
    title: "Ocean Noir",
    price: 3999,
    badgeText: "HOT DEALS"

  },
  {
    image1: "/assets/products/prod03.jpg",
    title: "Golden Oud",
    price: 4699,
    badgeText: "HOT DEALS"

  },
];

const Daily = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  return (
    <div className="product-list-section">
      <h2 className="section-title" data-aos="fade-up">DEAL OF THE DAY</h2>
      <div className="product-grid">
        {products.map((product, index) => (
          <div data-aos="fade-up" data-aos-delay={(index % 2) * 100}
          key={index}>
            <Productcard product={product} badgeText={`${product.discount}% OFF`} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Daily;

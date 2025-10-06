import React, { useEffect } from "react";
import Productcard from "./Productcard";
import AOS from 'aos';
import 'aos/dist/aos.css';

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

  },
];

const ProductList = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);
  return (
    <div className="product-list-section"  data-aos="fade-up">
      <h2 className="section-title">HOT PRODUCTS</h2>
      <div className="product-grid">
        {products.map((product, index) => (
          <Productcard key={index} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;

import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

const perfumeCTAData = [
  {
    img: "/assets/video/hero06.jpg",
    heading: "Best Seller",
    subtext: "Crafted for elegance, worn for memories.",
    link: "/shop",
  },
  {
    img: "/assets/products/prod04.jpg",
    heading: "Best Seller",
    subtext: "Explore timeless fragrance collections.",
    link: "/shop",
  },
];

const TopSelling = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  return (
    <>
     
      <section className="perfume-cta-section">
        <div className="perfume-cta-grid">
          {perfumeCTAData.map((item, index) => (
            <div
              key={index}
              className="perfume-cta-card"
              data-aos="fade-up"
              data-aos-delay={index * 200}
            >
              <img src={item.img} alt="perfume" className="perfume-cta-img" />
              <div className="perfume-cta-text" data-aos="fade-up">
                <h5>FROM ₹899</h5>
                <h4>{item.heading}</h4>
                <h2>{item.subtext}</h2>
                
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default TopSelling;

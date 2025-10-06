import React from "react";

const recommendedData = [
  {
    title: "Eau De Cologne",
    subtitle: "Scents For You To Choose",
    image: "/assets/Recommended/banner1.webp",
  },
  {
    title: "Perfume Oil",
    subtitle: "Scents For You To Choose",
    image: "/assets/Recommended/banner4.webp",
  },
  {
    title: "Eau Fraiche",
    subtitle: "Scents For You To Choose",
    image: "/assets/Recommended/banner3.webp",
  },
];

const Recommended = () => {
  return (
    <section className="recommended-section" style={{ marginBottom: "4rem" }}>
    {/* Left Big Card - Fade Left */}
    <div className="left-card" data-aos="fade-right">
      <img src={recommendedData[0].image} alt="product" />
      <div className="rec-text">
        <h4>{recommendedData[0].title}</h4>
        <p>{recommendedData[0].subtitle}</p>
        <a href="#">Discover Now</a>
      </div>
    </div>

    {/* Right Two Cards - One Fade Up, One Fade Down */}
    <div className="right-cards">
      {recommendedData.slice(1).map((item, idx) => (
        <div
          className="right-card"
          key={idx}
          data-aos={idx === 0 ? "fade-up" : "fade-down"}
          data-aos-delay={idx * 200}
        >
          <img src={item.image} alt="product" />
          <div className="rec-text">
            <h4>{item.title}</h4>
            <p>{item.subtitle}</p>
            <a href="#">Discover Now</a>
          </div>
        </div>
      ))}
    </div>
  </section>
  );
};

export default Recommended;

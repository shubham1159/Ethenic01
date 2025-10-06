import React from "react";

const MarqueeBrands = () => {
  const brands = [
    "Dior", "Chanel", "Tom Ford", "Gucci", "Versace",
    "Jo Malone", "Zaffra", "YSL", "Creed", "Armani",
  ];

  return (
    <div className="marquee-container">
      <div className="marquee-track">
        {[...brands, ...brands].map((brand, index) => (
          <span className="marquee-item" key={index}>{brand}</span>
        ))}
      </div>
    </div>
  );
};

export default MarqueeBrands;

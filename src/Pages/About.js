import React from "react";
import NewsLetter from "./NewsLetter";
import MarqueeBrands from "./MarqueeBrands";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const About = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true, // animations happen only once
      easing: "ease-in-out",
    });
  }, []);

  return (
    <div className="about-page">
      {/* Banner Section */}
      <section className="about-banner">
        <div className="container text-center">
          <h1 className="banner-title" data-aos="fade-down">
            Our Story
          </h1>
          <p
            className="banner-subtitle"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Crafted Elegance in Every Drop — Welcome to ZAFFRA
          </p>
        </div>
      </section>

      {/* Brand Philosophy */}
      <section className="about-section container">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-4 mb-lg-0" data-aos="fade-right">
            <img
              src="/assets/products/cta-banner/cta-banner-img-01.webp"
              alt="Perfume Bottle"
              className="img-fluid about-img rounded shadow"
            />
          </div>
          <div className="col-lg-6" data-aos="fade-left" data-aos-delay="200">
            <h2 className="section-title">
              Timeless Fragrance. Eternal Luxury.
            </h2>
            <p className="about-section-text">
              At <strong>NIVARA</strong>, we believe perfume is more than scent
              — it’s memory, identity, and expression. Each fragrance is crafted
              with rare ingredients, refined artistry, and an obsession with
              perfection.
            </p>
            <p className="about-section-text">
              Inspired by the timeless elegance of heritage perfumery, our
              collection bridges tradition and modern sophistication. Let each
              spray become a signature to your story.
            </p>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="what-we-do-section container my-5">
        <div className="row align-items-center">
          <div className="col-lg-6" data-aos="fade-right">
            <h2 className="section-title">What We Do</h2>
            <p className="about-section-text">
              At NIVARA, we blend timeless traditions with modern mastery. From
              scent design to luxurious packaging, every detail reflects our
              commitment to quality and uniqueness.
            </p>
            <p className="about-section-text">
              Our team of artisans, perfumers, and designers work passionately
              to create fragrances that resonate with emotion, elegance, and
              enduring memory.
            </p>
          </div>
          <div className="col-lg-6" data-aos="fade-left" data-aos-delay="200">
            <img
              src="/assets/video/hero05.jpg"
              alt="What We Do"
              className="img-fluid rounded shadow about-img"
            />
          </div>
        </div>
      </section>


      {/* Values Section */}
      <section
        className="about-values container text-center"
        data-aos="fade-up"
      >
        <h2 className="section-title mb-4">Our Values</h2>
        <div className="row">
          {["Sustainability", "Authenticity", "Elegance", "Craftsmanship"].map(
            (val, index) => (
              <div
                className="col-md-3 col-6 mb-4"
                key={index}
                data-aos="fade-up"
                data-aos-delay={index * 100} // stagger effect: 0ms, 100ms, 200ms...
              >
                <div className="value-card shadow-sm rounded p-3 h-100">
                  <h5 className="mb-2">{val}</h5>
                  <p className="small text-muted">
                    {val === "Sustainability"
                      ? "We source ethically & protect our planet."
                      : val === "Authenticity"
                      ? "We stay true to our origins and ingredients."
                      : val === "Elegance"
                      ? "We believe simplicity is the ultimate luxury."
                      : "Every bottle is handcrafted with passion."}
                  </p>
                </div>
              </div>
            )
          )}
        </div>
      </section>

      {/* <MarqueeBrands /> */}
      <NewsLetter />
    </div>
  );
};

export default About;

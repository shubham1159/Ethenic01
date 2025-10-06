import React, { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import AOS from "aos";
import "aos/dist/aos.css";

const images = [
  "/assets/video/hero06.jpg",
  "/assets/products/cat02.jpg",
  "/assets/products/prod04.jpg",
  "/assets/video/hero01.jpg",
  "/assets/video/hero05.jpg",
  "/assets/products/prod03.jpg",
];

const Gallery = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <section className="py-5" style={{ backgroundColor: "white" }}>
      <div className="container-fluid" data-aos="fade-up">
        <Swiper
          modules={[Autoplay]}
          loop={true}
          spaceBetween={16}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          speed={4000}
          breakpoints={{
            0: { slidesPerView: 1.5 },
            426: { slidesPerView: 2 },
            771: { slidesPerView: 3 },
            992: { slidesPerView: 4 },
            1200: { slidesPerView: 5 },
            1400: { slidesPerView: 6 },
          }}
          className="image-slider"
        >
          {images.concat(images).map((img, index) => (
            <SwiperSlide key={index}>
              <div
                className="img-wrapper"
                data-aos="zoom-in"
                data-aos-delay={(index % 6) * 100} 
              >
                <img
                  src={img}
                  alt={`slide-${index}`}
                  style={{ width: "100%" }}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Gallery;

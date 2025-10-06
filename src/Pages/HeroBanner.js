import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";

const Hero = () => {
  const images = [
    {
      src:'/assets/video/hero01.jpg',
      title: "Best Leather Chairs for Home Office",
      subtitle: "NEW COLLECTION",
    },
    {
      src: '/assets/products/prod04.jpg',
      title: "-30% for Modern Sofas",
      subtitle: "DISCOUNTS",
    },
    {
      src: '/assets/video/hero04.jpg',
      title: "Minimalistic Style Lights",
      subtitle: "COLLECTION",
    },
    {
      src:'/assets/video/hero02.jpg',
      title: "Modern Tables Collection",
      subtitle: "HOT DEAL",
    },
    {
      src: "/assets/video/hero05.jpg",
      title: "-30% for Modern Sofas",
      subtitle: "DISCOUNTS",
    },
    {
      src: "/assets/video/hero07.jpg",
      title: "Minimalistic Style Lights",
      subtitle: "COLLECTION",
    },
  ];

  return (
    <div className="container-fluid p-0">
      <Swiper
        modules={[Autoplay]}
        spaceBetween={0}
        slidesPerView={3} // default view for larger screens
        loop={true}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        breakpoints={{
          0: {
            slidesPerView: 1,  // phone screens
          },
          576: {
            slidesPerView: 1,  // still phone screens
          },
          768: {
            slidesPerView: 2,  // tablets
          },
          992: {
            slidesPerView: 3,  // laptops/desktops
          },
          1200: {
            slidesPerView: 3,  // large desktops
          },
        }}
        className="mySwiper"
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <div className="position-relative overflow-hidden image-card g-4">
              <img
                src={img.src}
                alt={img.title}
                className="img-fluid w-100 image-zoom"
              />
              <div className="overlay"></div>
              
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Hero;

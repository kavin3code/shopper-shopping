import React from "react";
import Slider from "react-slick";
import "./HeroCarousel.css";

// ✅ CORRECT PATH (Assets is inside components)
import banner1 from "./Assets/banner.jpg";
import banner2 from "./Assets/banner2.jpg";
import banner3 from "./Assets/banner3.jpg";

const HeroCarousel = () => {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    pauseOnHover: true,
    swipeToSlide: true,
  };

  return (
    <div className="hero-carousel">
      <Slider {...settings}>
        <div className="slide">
          <img src={banner1} alt="banner" />
        </div>
        <div className="slide">
          <img src={banner2} alt="banner" />
        </div>
        <div className="slide">
          <img src={banner3} alt="banner" />
        </div>
      </Slider>
    </div>
  );
};

export default HeroCarousel;

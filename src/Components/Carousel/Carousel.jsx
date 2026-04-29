import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import SliderImport from "react-slick";

const Slider = SliderImport.default || SliderImport;
function Carousel() {
  const settings = {
    className: "",
    dots: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: true,
    autoplay: true,
    speed: 500,
  };

  return (
    <div className="Slider-container">
      <Slider {...settings}>
        <div>
          <img
            src="/shopping.jpg"
            alt="" 
            height={'700px'}
            width={'100%'}
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
        </div>
        <div>
          <img
            src="/Couple_Shopping.jpg"
            alt=""
            height={'700px'}
            width={'100%'}
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
        </div>
      </Slider>
    </div>
  );
}

export default Carousel;

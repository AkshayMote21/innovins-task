import { Link } from "react-router-dom";
import dottedBox from "../assets/svg_icons/dotted-box.svg";
import mainImg from "../assets/images/main.webp";
import logo_1 from "../assets/images/logo (1).png";
import logo_6 from "../assets/images/logo (2).png";
import logo_5 from "../assets/images/logo (3).png";
import logo_4 from "../assets/images/logo (4).png";
import logo_3 from "../assets/images/logo (5).png";
import logo_2 from "../assets/images/logo (6).png";
import leftArrow from "../assets/svg_icons/left-arrow.svg";
import rightArrow from "../assets/svg_icons/right-arrow.svg";

function HeroSection() {
  const logos = [logo_1, logo_2, logo_3, logo_4, logo_5, logo_6];
  return (
    <div className="hero-section row">
      <div className="col-5 d-flex justify-content-between" >
        <div className="col-1">
          <span className="white-square"></span>
        </div>
        <div className="hero-shop-section col-10">
          <p>Let's make Business Easier,</p>
          <p>Place your Orders Here!</p>
          <p className="col-10 mb-5">Evaluate your culinary journey with our premium kitchen essentials. Shop now and discover the difference in your cooking experience!</p>
          <Link className="hero-shop-btn col-7" to="/">Shop Now</Link>
        </div>
      </div>
      <div className="col-7">
        <img src={dottedBox} alt="dottedBox" />
        <img src={mainImg} alt="mainImg" />

      </div>
      <div className="logo-slider mx-auto mb-5">
        <img src={leftArrow} alt="leftArrow" />
        <div className=" d-flex justify-content-between align-items-center">
          {logos.map((logo, index) => (
            <img key={index} src={logo} alt={`logo-${index + 1}`} className="logo-in-slide" />
          ))}
        </div>
        <img src={rightArrow} alt="rightArrow" />
      </div>
      
    </div>
  );
}

export default HeroSection;

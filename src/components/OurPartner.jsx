
import leftArrow from "../assets/svg_icons/left-arrow.svg";
import rightArrow from "../assets/svg_icons/right-arrow.svg";
import play from "../assets/svg_icons/play.svg";
import video from "../assets/images/video.webp";

function OurPartner() {
  return (
    <div className="our-partner-bg pt-5 pb-5">
      <div className='our-partner mx-auto container'>
        <p>Discover Our Partner Brands</p>
        <p className="pb-4">Discover the art of culinary excellence with our premium selection  <br/> of kitchenware essentials</p>
        <div className="d-flex mx-auto justify-content-center mb-5 ">
          <img className="me-3" src={leftArrow} alt="leftArrow" />
          <div className="video-card">
            <img src={video} alt="video" />
            <img src={play} alt="play" />
          </div>
          <img className="ms-3" src={rightArrow} alt="rightArrow" />
        </div>
      </div>
    </div>
  )
}

export default OurPartner;    
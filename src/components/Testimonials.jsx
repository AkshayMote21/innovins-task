
import { Link } from "react-router-dom";
import leftArrow from "../assets/svg_icons/left-arrow.svg";
import rightArrow from "../assets/svg_icons/right-arrow.svg";
import quote_right from "../assets/svg_icons/quote (1).svg";
import quote_left from "../assets/svg_icons/quote (2).svg";
import photo_1 from "../assets/images/photo (1).webp";
import photo_2 from "../assets/images/photo (2).webp";
function Testimonials() {
  return (
    <div className="testimonial-bg-color pt-5 pb-5">
      <div className='testimonials mx-auto'>
        <p>What Our Customer Says</p>
        <p>Discover the art of culinary excellence with our premium selection of <br/>kitchenware essentials</p>
        <div className="d-flex mx-auto justify-content-around mb-5 ">
          <img className="me-2" src={leftArrow} alt="leftArrow" />
          <div className="row">
            <div className="col-6">
              <div className="review">
                <div className="d-flex justify-content-between py-5">
                  <img src={quote_left} alt="quote_left" />
                  <div className="review-img">
                    <img src={photo_1} alt="photo_1" />
                  </div>
                  <img src={quote_right} alt="quote_right" />
                </div>
                <div className="mb-4">
                  <span style={{fontWeight:"bold", color:"black"}}>Issabella </span>
                  <span>| </span> 
                  <span style={{color:"#8cbc1f",textDecoration:"underline"}}>Kitchenware</span>   
                </div>
                <p>I have great experience in Desai.mu as they have stunning customer support with the brilliant design team. Over all Desai.mu will reach its apex</p>
              </div>
            </div>
            <div className="col-6">
              <div className="review">
                <div className="d-flex justify-content-between py-5">
                  <img src={quote_left} alt="quote_left" />
                  <div className="review-img">
                    <img src={photo_2} alt="photo_2" />
                  </div>
                  <img src={quote_right} alt="quote_right" />
                </div>
                <div className="mb-4">
                  <span style={{fontWeight:"bold", color:"black"}}>Markus </span>
                  <span>| </span> 
                  <span style={{color:"#8cbc1f",textDecoration:"underline"}}>Kitchenware</span>   
                </div>
                <p>I have great experience in Desai.mu as they have stunning customer support with the brilliant design team. Over all Desai.mu will reach its apex</p>
              </div>
            </div>
          </div>
          <img className="ms-2" src={rightArrow} alt="rightArrow" />
        </div>
        <Link className="test-view-all">View All</Link>
      </div>
    </div>
    
  )
}

export default Testimonials;   
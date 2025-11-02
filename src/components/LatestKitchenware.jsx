import { Link } from "react-router-dom";
import product_1 from "../assets/images/product (1).webp";
import product_2 from "../assets/images/product (2).webp";
import product_3 from "../assets/images/product (3).webp";
import product_4 from "../assets/images/product (4).webp";
import logo from "../assets/images/logo (2).png";
import arrow from "../assets/svg_icons/arrow.svg";

import heart from "../assets/svg_icons/heart.svg";
function LatestKitchenware() {
    const products = [
      {src:product_1,name:"Black & Copper Plated Kitchen Cutlery Set",ogPrice:"34,999",discountedPrice:"29,000"},
      {src:product_2,name:"Black & Copper Plated Kitchen Cutlery Set",ogPrice:"34,999",discountedPrice:"29,000"},
      {src:product_3,name:"Black & Copper Plated Kitchen Cutlery Set",ogPrice:"34,999",discountedPrice:"29,000"},
      {src:product_4,name:"Black & Copper Plated Kitchen Cutlery Set",ogPrice:"34,999",discountedPrice:"29,000"},
    ];
  return (
    <div className="latest-kitchenware pt-5">
      <div className='container'>
        <p>Latest Kitchenware</p>
        <p>Discover the art of culinary excellence with our premium selection of <br/>kitchenware essentials</p>
        <div className="mt-5">
          <div className="row">
            {products.map((product,index)=>(
              <div className="col-3">
                <div className="mx-1 px-3">
                  <div className="cstm-offer d-flex justify-content-between align-items-center pt-3 mb-3">
                    <p>Flat 20% off</p>
                    <img className="me-2" src={heart} alt="heart" />
                  </div>
                  <div className="cstm-imgs">
                    <img key={index} src={product.src} alt={`img-${index + 1 }`} />
                    <img src={logo} alt="logo" />
                    <hr/>
                  </div>
                  <div className="cstm-description text-start ">
                    <p className="mb-2">{product.name}</p>
                    <span className="me-2 ">₹{product.discountedPrice}</span> 
                    <span><del>₹{product.ogPrice}</del></span><br/>
                    <Link className="view-details ">View Details <img className="ms-2" src={arrow} alt="arrow" /></Link>
                  </div>
                </div>
                
              </div>
            ))}
          </div>
        </div>
        <Link className="view-all mt-5">View All</Link>
      </div>
    </div>
    
  )
}

export default LatestKitchenware;    

import rightArrow from "../assets/svg_icons/right-arrow.svg";
import leftArrow from "../assets/svg_icons/left-arrow.svg";

import img_1 from "../assets/images/img (1).webp";
import img_3 from "../assets/images/img (2).webp";
import img_2 from "../assets/images/img (3).webp";

function KitchenwareEssentials() {
  const products = [
    {src:img_1,name:"Cookware"},
    {src:img_2,name:"Kitchen Utensils"},
    {src:img_3,name:"Cutlery"},
  ];
  const productNames = [];
  return (
    <div className='premium-kitchenware'>
      <p>Premium Kitchenware Essentials</p>
      <p>Discover the art of culinary excellence with our premium selection of <br/>kitchenware essentials</p>
      <div className="d-flex mx-auto">
        <img className="me-2" src={leftArrow} alt="leftArrow" />
        <div className="row">
          {products.map((product,index)=>(
            <div className="col position-relative">
              <img key={index} src={product.src} alt={`img-${index + 1 }`} />
              <div className="cstm-overlay">
                <h5 className="mb-0">{product.name}</h5>
              </div>
            </div>
          ))}
        </div>
        <img className="ms-2" src={rightArrow} alt="rightArrow" />
      </div>
    </div>
  )
}

export default KitchenwareEssentials;   
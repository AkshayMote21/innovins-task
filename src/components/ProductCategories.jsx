
import category_1 from "../assets/images/category (1).webp";
import category_2 from "../assets/images/category (2).webp";
import category_4 from "../assets/images/category (3).webp";
import category_3 from "../assets/images/category (4).webp";
import leftArrow from "../assets/svg_icons/left-arrow.svg";
import rightArrow from "../assets/svg_icons/right-arrow.svg";
function ProductCategories() {
      const products = [
        {src:category_1,name:"Kitchenware",description:"Explore our wide range of pots, pans and skillets"},
        {src:category_2,name:"Electric Appliances",description:"Elevate your cooking experience with innovative gadgets"},
        {src:category_3,name:"Cookwares",description:"From Refrigerators to Freeze Counters, cooling range"},
        {src:category_4,name:"Sinks",description:"Discover high-quality hygiene and storage range"},
      ];
  return (
    <div className="product-categories pt-5">
      <div className='container'>
        <p>Product Categories</p>
        <p>Discover the art of culinary excellence with our premium selection of <br/>kitchenware essentials</p>
        <div className="d-flex mx-auto">
          <img className="me-2" src={leftArrow} alt="leftArrow" />
          <div className="row">
            {products.map((product,index)=>(
              <div className="col-3">
                <img className="product-img" key={index} src={product.src} alt={`img-${index + 1 }`} />
                <div className="product-info">
                  <h5 className="mb-0">{product.name}</h5>
                  <p>{product.description}</p>
                </div>
              </div>
            ))}
          </div>
          <img className="ms-2" src={rightArrow} alt="rightArrow" />
        </div>
      </div>
    </div>
  )
}

export default ProductCategories;   
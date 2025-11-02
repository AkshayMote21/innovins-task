import logo from "../assets/svg_icons/logo.svg";
import searchIcon from "../assets/svg_icons/search.svg";
import micIcon from "../assets/svg_icons/mic.svg";
import cart from "../assets/svg_icons/shopping_bag.svg";
import user from "../assets/svg_icons/person.svg";
import wishlist from "../assets/svg_icons/heart.svg";
import downArrow from "../assets/svg_icons/down-arrow.svg";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div>
      <div className="topbar">
        ENJOY LOW-COST EMI ON ALL KITCHENWARE. SHOP NOW, COOK UP!
      </div>
      <div className="nav-logo-section">
        <div className="container">
          <div className="d-flex align-items-center">
            <img src={logo} alt="logo" />
          </div>
          <div className="d-flex align-items-center justify-content-between col-9">
            <div className="search-bar col-7">
              <img src={searchIcon} alt="search" className="left-icon" />
              <input type="text" placeholder="Search" />
              <img src={micIcon} alt="mic" className="right-icon" />
            </div>
            <div className="d-flex col-4 justify-content-between">
              <div className="v-line"></div>
              <div className="user-bg"><img src={user} alt="user" /></div>
              <div className="user-bg"><img src={wishlist} alt="wishlist" /></div>
              <div className="user-bg"><img src={cart} alt="cart" /></div>
              <div className="language">
                <span>English</span>
                <img src={downArrow} alt="downArrow"  />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container nav-link-section d-flex justify-content-between align-items-center">
        <Link className="nav-links" to="/">Kitchenware</Link>
        <Link className="nav-links" to="/">Cookware</Link>
        <Link className="nav-links" to="/">Pressure Cookers</Link>
        <Link className="nav-links" to="/">Electric Appliances</Link>
        <Link className="nav-links" to="/">Gas Appliances</Link>
        <Link className="nav-links" to="/">Sinks</Link>
        <Link className="nav-links" to="/">Ceiling fans</Link>
        <Link className="nav-links" to="/">About Us</Link>
        <Link className="nav-links" to="/">Contact Us</Link>
        <Link className="nav-links reseller-btn" to="/">Register as a Reseller</Link>
      </div>
    </div>
  );
}

export default Navbar;

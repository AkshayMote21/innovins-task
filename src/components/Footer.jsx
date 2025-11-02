import call from "../assets/svg_icons/call.svg";
import mail from "../assets/svg_icons/mail.svg";
import message from "../assets/svg_icons/messaage.svg";

import instagram from "../assets/svg_icons/instagram.svg";
import twitter from "../assets/svg_icons/twitter.svg";
import linkedin from "../assets/svg_icons/linkedin.svg";
import facebook from "../assets/svg_icons/facebook.svg";

function Footer() {
  return (
    <>
      <div className="footer">
        <div className="row d-flex justify-content-between">
          <div className="col-3">
            <h5 className="mb-4">DESAI.MU</h5>
            <div className=" d-flex justify-content-between">
              <div>
                <p>About Us</p>
                <p>Register as Reseller</p>
                <p>FAQs</p>
              </div>
              <div>
                <p>Contact Us</p>
                <p>Privacy Policy</p>
                <p>Terms of Use</p>
              </div>
            </div>
          </div>
          <div className="col-3">
            <h5 className="mb-4">SHOP</h5>
            <div className=" d-flex justify-content-between">
              <div>
                <p>Kitchenware</p>
                <p>Cookware</p>
                <p>Electric Appliances</p>
              </div>
              <div>
                <p>Pressure Cookers</p>
                <p>Gas Applications</p>
                <p>Ceiling Fans</p>
              </div>
            </div>
          </div>
          <div className="col-2">
            <h5 className="mb-4">CONTACT US</h5>
            <div className="contact-icons">
              <img src={mail} alt="mail" />
              <img src={call} alt="call" />
              <img src={message} alt="message" />
            </div>
            <p> Temp Address, Near West Express Highway, Mumbai 400101</p>
          </div>
        </div>
      </div>
      <div className="copy-rights">
        <div className="container d-flex justify-content-between align-items-center">
          <p>2024 Desai.mu. All Rights Reserved Design and Developed by innovines.</p>
          <div className="social-media">
            <img src={facebook} alt="facebook" />
            <img src={twitter} alt="twitter" />
            <img src={linkedin} alt="linkedin" />
            <img src={instagram} alt="instagram" />
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;

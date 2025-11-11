import "./Footer.css"
import { FaGithub } from "react-icons/fa6";
import logo from "../assets/Beach.jpg"
import { FaInstagram, FaWhatsapp } from "react-icons/fa6";


function Footer() {
  return (
    <>
      <div className="footer-container">
          <div className="logo">
            <div className="logo-pic">
                <img src={logo} alt="logo" />
            </div>
            <div className="Company">
            <div className="Company-name">John Tours</div>
            <div className="Company-tagline">Karibu Kenya</div>
            </div>

          </div>
          <div className="Links">
            <div className="link"><FaInstagram /></div>
            <div className="link"><FaWhatsapp /></div>
          </div>

          <div className="Other_Links">
            <a href="">About Us</a>
            <a href="">Reviews</a>
            <a href="">FAQS</a>
          </div>
      </div>
<div className="about-dev">     
    
 <a href="https://github.com/SamuelNjuguna-bot/React_Reminder" target="blank">About the Developer <FaGithub /></a>

 </div>
    </>
  )
}

export default Footer

import "./Header.css";
import logo from "../assets/header-logo.jpg";
import { NavLink } from "react-router-dom";
function Header() {
  return (
    <div className="header">
      <div className="image-container">
        <img src={logo} className="logo-image" alt="Logo" />
      </div>

      <div className="company_name">John Tours</div>
      <div className="logo-tagline">Karibu Kenya</div>
      <div className="Nav-Links">
        <Navigation to="/" label="Home"></Navigation>
        <Navigation to="/about" label="About">About Us</Navigation>
        <Navigation to="/destinations" label="Destinations">Destination</Navigation>
        <Navigation to="/triptypes" label="Trip types">Trip Types </Navigation>
      </div>
    </div>
  );

  function Navigation({to, label}){
return(
  <>
      <NavLink
    to={to}
    className={({isActive})=> (isActive ? "active" : "")}
    >
      {label}
    </NavLink>
  </>
)
  }
}

export default Header;

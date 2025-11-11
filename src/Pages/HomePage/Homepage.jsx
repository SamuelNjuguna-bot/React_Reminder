import Header from "../../Components/Header";
import heroImage from "../../assets/Beach-Image.jpg";
import Beach from "../../assets/Beach.jpg";
import EcoTour from "../../assets/Eco tours.jpg";
import Safari from "../../assets/Safaris.jpg";
import Mountain from "../../assets/Mountain.jpg";
import profile1 from "../../assets/profile 1.jpg";
import profile2 from "../../assets/Profile 2.jpg";
import "./Homepage.css";
import Footer from "../../Components/Footer";

import { FaQuoteLeft } from "react-icons/fa6";

function Homepage() {
  return (
    <>
      <Header />

      {/*  Hero Section*/}

      <div className="hero-image-wrapper">
        <div className="hero-tagline">We love adventurous spirits</div>
      </div>
      <div className="AboutUs">
        <p className="aboutHeader">About Us</p>
        <p>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Id eos enim
          ducimus soluta natus, hic dicta eveniet adipisci expedita quos iste
          totam dolores officia, ex quia dolore quod officiis? Voluptates?
        </p>
      </div>

      {/* Featured Destinations*/}

      <div className="featured-container">
        <div className="feature-heading">Must Visit !!!</div>
        <div className="feature_cards">
          <Card fetaured_destination_name="Diani" pic={Beach} price="1000" />
          <Card fetaured_destination_name="Safari" pic={Safari} price="800" />
          <Card
            fetaured_destination_name="Eco Tours"
            pic={EcoTour}
            price="600"
          />
          <Card
            fetaured_destination_name="Mt Kenya"
            pic={Mountain}
            price="200"
          />
        </div>
      </div>

      {/* Testimonials */}
      <div className="feature-heading">Testimonials !!!</div>
      <div className="Testimonial-Container">
        <TestimonialCard
          profile_pic={profile1}
          name={"Alexandria"}
          remarks={
            " Kenya is really a beatiful Country. Cant wait to visit it next Summer ...."
          }
        />
        <TestimonialCard
          profile_pic={profile2}
          name={"John"}
          remarks={"Breathtaking Landscapes, nice people, delicious cuisines "}
        />
      </div>

      {/* Subscription */}
      <div className="feature-heading"> Subscribe To Our Latest News</div>
      <div className="subscription">
        <input type="text" placeholder="Enter your Email to subscribe" className="subscription-input" />
        <button className="subscription-btn">Subscribe</button>
      </div>

      <Footer />
    </>
  );
  function Card({ fetaured_destination_name, pic, price }) {
    return (
      <>
        <div className="card_content">
          <img src={pic} alt="feature image" />
          <div className="feature_name">{fetaured_destination_name}</div>
          <div className="feature_price">
            Price: $<span> {price} </span>
          </div>
        </div>
      </>
    );
  }
}
function TestimonialCard({ profile_pic, name, remarks }) {
  return (
    <>
      <div className="testimonial-Card">
        <div className="profile_picture">
          <img src={profile_pic} alt="profile Picture" />
        </div>
        <div className="Profile_name">{name}</div>
        <div className="remarks">
          <FaQuoteLeft color="Orange" />

          {remarks}
          <FaQuoteLeft color="Orange" />
        </div>
      </div>
    </>
  );
}
export default Homepage;

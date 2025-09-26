import React from "react";

import "./Hero.css";
import dark_arrow from "../../assets/dark_arrow.png";

const Hero = () => {
  return (
    <div className="hero container">
      <div className="hero-text">
        <h1>We Ensure Better Education for You</h1>
        <p>
          We offer Online,Doorstep, and in-campus classses bed by industry
          experts. Whether you're advancing your career or exploring new skills.
          SMART CLICK is here to help you success.
        </p>
        <button className="btn">
          Explore more
          <img src={dark_arrow} alt="" />
        </button>
      </div>
    </div>
  );
};

export default Hero;

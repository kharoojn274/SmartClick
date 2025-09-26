import React from "react";
import "./About.css";
import about_img from "../../assets/about.png";

const About = () => {
  return (
    <div className="about">
      <div className="about-left">
        <img src={about_img} alt="" className="about-img" />
      </div>
      <div className="about-right">
        <h3>ABOUT SMART CLICK ACADEMY</h3>
        <h2>Where Learning Clicks</h2>
        <p>
          Smart Click, Your Premier destination for IT solutions and training.
          At Smart Click, We believe in empowering individuals with the
          knowledge and skills need it to thrive in today's world.
        </p>
        <p>
          With our innovative approach to education, we offer a comprehensive
          range of courses designed to meet the divorce needs of our students.
          Whether you prefer the convenience of online learning, the
          personalized attention of doorstep classes, or the vibrant atmosphere
          of in-campus sessions, smart click hairs got you covered.
        </p>
        <p>
          Our experienced instructors are industry experts who are passionate
          about sharing their knowledge in expertise with you. They'll guide you
          every step of the way, ensuring date you not only understand the
          material but also gain practical, hands on experience that you can
          apply in Real-world scenarios.
        </p>
        <p>
          At smart click, we're committed to your success. Explore new
          opportunities, or simply enhance your skill, we're here to help you
          achieve your goals. Join us today in unlock your potential with smart
          click where learning clicks!
        </p>
      </div>
    </div>
  );
};

export default About;

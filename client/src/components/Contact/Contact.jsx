import React from "react";
import "./Contact.css";
import msg_icon from "../../assets/msg-icon.png";
import phone_icon from "../../assets/phone-icon.png";
import location_icon from "../../assets/location-icon.png";
import white_arrow from "../../assets/white-arrow.png";
import time_icon from "../../assets/time-icon.png";

const Contact = () => {
  // web3forms script
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "fc8e0197-ff85-46bd-9c45-a2c0924f48db");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  return (
    <div className="contact">
      <div className="contact-col">
        <h3>
          Send Us a Message <img src={msg_icon} alt="" />
        </h3>
        <p>
          Feel free to reach out through contact form or find our contact
          information below. Your feedback, questions and suggestions are
          important to us as we strive to provide exceptional service to our
          Acadmey students.
        </p>
        <ul>
          <li>
            {" "}
            <img src={phone_icon} alt="" /> 0334 9217981 Janzaib Sohail
          </li>
          <li>
            {" "}
            <img src={phone_icon} alt="" /> 0302 5134409 Irshad Khan
          </li>
          <li>
            {" "}
            <img src={location_icon} alt="" />
            Sher Akbar Street Near 132 KV Grid Station <br />
            Canal Road, Peshawar{" "}
          </li>

          <li>
            {" "}
            <img src={time_icon} alt="" /> From 02:00PM to 10:00PM
          </li>
        </ul>
      </div>

      <div className="contact-col">
        <form action="" onSubmit={onSubmit}>
          <label htmlFor="">Your name</label>
          <input
            type="text"
            placeholder="Enter your name"
            name="name"
            required
          />

          <label htmlFor="">Phone Number</label>
          <input
            type="tel"
            placeholder="Enter your mobile number"
            name="phone"
            required
          />

          <label htmlFor="">Write your message here</label>
          <textarea
            name="message"
            rows="6"
            placeholder="Enter your message"
            required
          ></textarea>
          <button type="submit" className="btn dark-btn">
            Submit now <img src={white_arrow} alt="" />
          </button>
        </form>
        <span>{result}</span>
      </div>
    </div>
  );
};

export default Contact;

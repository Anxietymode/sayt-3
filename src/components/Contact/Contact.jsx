import React from 'react';
import './Contact.css';
import img8 from "../../assets/292be395ce4e06547c1cf75ce28c658efa7704c2.jpg"
function Contact() {
  return (
    <section className="contact">
      <div className="container contact-grid">
        <div className="contact-left">
          <img src={img8} alt="Contact Office" />
        </div>
        <div className="contact-right">
          <h2 className="section-title text-left">CONTACT US</h2>
          <form className="contact-form">
            <input type="text" placeholder="Name" />
            <input type="email" placeholder="Email" />
            <input type="text" placeholder="Subject" />
            <textarea placeholder="Message" rows="4"></textarea>
            <button type="submit" className="btn-send">SEND MESSAGE</button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
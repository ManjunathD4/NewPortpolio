import React, { useState } from 'react';
import './Contact.css';
import AnimatedSection from './AnimatedSection';

const Contact = () => {
  const [result, setResult] = useState("Send Message");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    // Replace with your Web3Forms Access Key
    formData.append("access_key", "1d8eb0eb-7b21-461a-840a-8a7d92fd1810");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Message Sent Successfully!");
      event.target.reset();
      setTimeout(() => setResult("Send Message"), 5000);
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <AnimatedSection>
          <h2 className="section-title">Get In Touch</h2>
        </AnimatedSection>
        <AnimatedSection className="contact-content glass-card" delay="delay-1">
          <div className="contact-info">
            <h3>Let's talk about everything!</h3>
            <p>
              Feel free to reach out for collaborations, opportunities, or just to say hi.
            </p>

            <div className="social-links">
              <a href="https://github.com/ManjunathD4" target="_blank" rel="noopener noreferrer" className="social-link">GitHub</a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="social-link">LinkedIn</a>
            </div>

            <div className="resume-download">
              <a href="/Manjunath_Desai_4.pdf" className="btn btn-primary" download="Manjunath_Desai_Resume.pdf">Download Resume</a>
            </div>
          </div>

          <form className="contact-form" onSubmit={onSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" placeholder="Your Name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" placeholder="Your Email" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" placeholder="Your Message" required></textarea>
            </div>
            <button type="submit" className="btn btn-primary btn-submit">{result}</button>

          </form>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Contact;

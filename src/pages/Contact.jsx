import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';
import './Contact.css';

const Contact = () => {
  const form = useRef();

  const handleInquirySubmission = (e) => {
    e.preventDefault();

    // Initializing the transmission via EmailJS
    emailjs.sendForm(
      'service_6cq1769',   // Your Service ID
      'template_d61rmik',  // Your Template ID
      form.current,
      'SqxwkAVAPuz5dazwk'    // Your Public Key
    )
    .then((result) => {
        console.log("Transmission Status:", result.text);
        
        // Professional Success Alert
        alert("Success! Your message has been transmitted. I will review your inquiry and respond shortly.");
        
        e.target.reset(); // Resetting form fields after successful submission
    }, (error) => {
        console.log("Transmission Error:", error.text);
        
        // Professional Error Alert
        alert("Transmission Failed. We encountered a technical issue. Please attempt again or reach out to me directly via LinkedIn.");
    });
  };

  return (
    <section id="contact" className="contact-sec">
      <div className="contact-box">
        <h5>// CONTACT & COLLABORATION</h5>
        <h2>Let's Build Something <span>Exceptional</span></h2>
        <p>Currently available for freelance opportunities and technical collaborations. 
           Please provide your details below to initiate a discussion.</p>
        
        <form ref={form} onSubmit={handleInquirySubmission} className="contact-form">
          {/* Form attributes optimized for EmailJS integration */}
          <input 
            type="text" 
            name="name" 
            placeholder="Full Name / Organization" 
            required 
          />
          <input 
            type="email" 
            name="email" 
            placeholder="Professional Email Address" 
            required 
          />
          <textarea 
            name="message" 
            placeholder="Please provide a brief overview of your project or inquiry" 
            rows="6" 
            required
          ></textarea>
          
          <button type="submit" className="main-btn">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
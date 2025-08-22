import React from "react";
import { FiPhoneCall, FiMail, FiMap } from "react-icons/fi";
import "./contact.css"; // Assuming you have a CSS file for styling

export default function ContactSection() {
  return (
    <section className="py-5">
      <div className="container">
        <div className="row g-4">
          {/* Google Map */}
          <div className="col-md-12">
            <div className="ratio ratio-4x3 rounded overflow-hidden shadow">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3313.3211954524834!2d73.0551!3d33.6844!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df9567d96d0c15%3A0xc43149dd1d0953c5!2sIslamabad%2C%20Pakistan!5e0!3m2!1sen!2s!4v1699697618452"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Map"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container mt-5  p-4 rounded">
        <div className="row">
             {/* Contact Form */}
             <div className="col-md-6 p-5">
                          
                         <div className="text-warning fw-bold fs-3 mb-2">___</div>
                         <h1 className="fw-light fs-5 mb-3">GET IN TOUCH</h1>
                         <h2 className="fw-bold fs-1 my-4 ">
                           Schedule a Quote
                         </h2>
                         <p className="my-4">
                           Solar energy is a clean, renewable source of power that can help
                           reduce your carbon footprint and save on energy costs.
                         </p>
                         <div className="contact-info-list">
  <div className="d-flex align-items-center gap-3 border-bottom py-2">
    <div className="icon-circle">
      <FiPhoneCall className="text-warning fs-5" />
    </div>
    <span className="fw-bold">(123) 456-7890</span>
  </div>

  <div className="d-flex align-items-center gap-3 border-bottom py-2">
    <div className="icon-circle">
      <FiMail className="text-warning fs-5" />
    </div>
    <span className="fw-bold">needhelp@company.com</span>
  </div>

  <div className="d-flex align-items-center gap-3 border-bottom py-2">
    <div className="icon-circle">
      <FiMap className="text-warning fs-5" />
    </div>
    <span className="fw-bold">60 Brooklyn Street New York. USA</span>
  </div>
</div>
                       
                       </div>
          <div className="col-md-6 bg-light p-5 rounded">
            <h2 className="mb-4">Contact Us</h2>
            <form>
              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-control" placeholder="Your name" required />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" placeholder="Your email" required />
              </div>
              <div className="mb-3">
                <label className="form-label">Subject</label>
                <input type="text" className="form-control" placeholder="Subject" />
              </div>
              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea className="form-control" rows="4" placeholder="Your message"></textarea>
              </div>
              <button type="submit" className="btn btn-warning">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
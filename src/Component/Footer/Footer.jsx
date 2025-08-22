import React from "react";
import { FiMail, FiPhone } from "react-icons/fi";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import "./Footer.css";

import { Link } from "react-router-dom";
import logolight from "../../assets/images/logo-light.png";
export default function Footer() {
  return (
    <>
      <footer className="bg-dark text-light py-5 mt-5 ">
        <div className="container">
          <div className="row text-center text-md-start my-5 py-5">
  <div className="col-12 col-md-6 col-lg-3 mb-4 mb-lg-0">
    <Link className="navbar-brand" to="/">
      <img
        src={logolight}
        alt="Logo"
        height="60"
        className="mb-4"
      />
    </Link>
    <p>
      We Offer a Wide Range of Quality Solar Panel Installation Services.
    </p>
    <div className="d-flex flex-column align-items-center align-items-md-start gap-2">
      <span>
        <FiMail style={{ color: "#fcc70b" }} className="me-1" />
        info@example.com
      </span>
      <span>
        <FiPhone style={{ color: "#fcc70b" }} className="me-1" />
        +923318982784
      </span>
    </div>
  </div>

  <div className="col-12 col-md-6 col-lg-3 mb-4 mb-lg-0">
    <h2>Explore</h2>
    <ul className="list-unstyled mt-4">
      <li><a href="/" className="text-light text-decoration-none">About</a></li>
      <li><a href="/" className="text-light text-decoration-none">Leadership Team</a></li>
      <li><a href="/" className="text-light text-decoration-none">Our Services</a></li>
      <li><a href="/" className="text-light text-decoration-none">Recent Projects</a></li>
      <li><a href="/" className="text-light text-decoration-none">Contact</a></li>
    </ul>
  </div>

  <div className="col-12 col-md-6 col-lg-3 mb-4 mb-lg-0">
    <h2>Services</h2>
    <ul className="list-unstyled mt-4">
      <li><a href="/" className="text-light text-decoration-none">Solar Technology</a></li>
      <li><a href="/" className="text-light text-decoration-none">Solar Installation</a></li>
      <li><a href="/" className="text-light text-decoration-none">Battery Materials</a></li>
      <li><a href="/" className="text-light text-decoration-none">Battery Equipment</a></li>
      <li><a href="/" className="text-light text-decoration-none">Charge Controllers</a></li>
    </ul>
  </div>

  <div className="col-12 col-md-6 col-lg-3">
    <h2>Contact</h2>
    <p className="mt-4">
      60 Brooklyn Golden Street<br /> New York 8800<br /> United States
    </p>
    <div className="d-flex justify-content-center justify-content-md-start gap-3 mt-3">
      <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-light fs-5">
        <FaFacebookF />
      </a>
      <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-light fs-5">
        <FaTwitter />
      </a>
      <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-light fs-5">
        <FaInstagram />
      </a>
      <a href="https://youtube.com" target="_blank" rel="noreferrer" className="text-light fs-5">
        <FaYoutube />
      </a>
    </div>
  </div>
</div>
        </div>
        <hr />
        <p className="text-center">
          &copy; Copyrights are Reserved by
          <span className="text-warning">
            {" "}
            <a href="https://yourcompany.com">YourCompany.com</a>
          </span>{" "}
        </p>
      </footer>
    </>
  );
}

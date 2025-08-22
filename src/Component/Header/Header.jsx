import React from "react";
import { SiFacebook, SiInstagram, SiX, SiYoutube } from "react-icons/si";
import { FiPhone, FiMapPin } from "react-icons/fi";
import logo from "../../assets/images/logo.svg"; // Adjust the path as necessary
import { Link } from "react-router-dom";
import "./Header.css"; // Import your CSS file for styling
import Button from "../Button/Button"; // Import your Button component
export default function Header() {
  return (
    <>
      {/* Header 1 - Logo and Button */}
      <header className="bg-dark text-white py-3 border-bottom sticky-top">
        <div className="container">
          <div className="row align-items-center justify-content-between">
            <div className="col-md-6">
              <h1 className="h3 m-0">
                {" "}
                <span>
                  <img className="img-fluid w-25" src={logo} alt="" />
                </span>
                <span className="fw-light"> market</span>{" "}
              </h1>
            </div>
            <div className="col-md-6 text-md-end mt-2 mt-md-0">
              <Button text="Contact Us" onClick={() => alert("Contact Us clicked!")} />
            </div>
          </div>
        </div>
      </header>
      {/* Header 2 - Sticky Top Bar */}
      <div className="bg-light text-black ">
        <div className="container">
          <div className="container-fluid py-2">
            <div className="d-flex align-items-center justify-content-between flex-wrap">
              {/* Social Icons Left */}
              <div className="d-flex align-items-center gap-3">
                <a href="#" className="text-black">
                  <SiFacebook />
                </a>
                <a href="#" className="text-black">
                  <SiInstagram />
                </a>
                <a href="#" className="text-black">
                  <SiX />
                </a>
                <a href="#" className="text-black">
                  <SiYoutube />
                </a>
              </div>

              {/* Contact Info Center */}
              <div className="d-flex align-items-center gap-4 flex-wrap">
                <span>
                  <FiPhone style={{ color: "#fcc70b" }} className="me-1" />{" "}
                  +923318982784
                </span>
                <span>
                  <FiPhone style={{ color: "#fcc70b" }} className="me-1" />{" "}
                  +923351092493
                </span>
                <span>
                  <FiMapPin style={{ color: "#fcc70b" }} className="me-1" />{" "}
                  Peshawar, Pakistan
                </span>
              </div>

              {/* Career / News / FAQs Right with Vertical Lines */}
              <div className="d-flex align-items-center">
                <Link className="text-black text-decoration-none hover-yellow">
                  Career
                </Link>
                <div className="vr mx-3" style={{ height: "20px" }}></div>
                <Link className="text-black text-decoration-none hover-yellow">
                  News & Media
                </Link>
                <div className="vr mx-3" style={{ height: "20px" }}></div>
                <Link className="text-black text-decoration-none hover-yellow">
                  Faqs
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

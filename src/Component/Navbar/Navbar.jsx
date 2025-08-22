import React from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../../assets/images/solamlogo.png";
import "./Navbar.css";
import { MdEmail } from "react-icons/md";
import Button from "../Button/Button";

function Navbar() {
    const handleClick = () => {
    alert("Button clicked!");
  };
  const location = useLocation(); // to get current path

  return (
    <nav className="navbar navbar-expand-lg bg-white py-3 shadow-sm">
      <div className="container">

        {/* Logo */}
        <Link className="navbar-brand" to="/">
          <img src={logo} alt="Logo" height="60" />
        </Link>

        {/* Toggler button for small screens */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapsible content */}
        <div className="collapse navbar-collapse justify-content-between align-items-center" id="navbarNav">

          {/* Navigation Links */}
          <ul className="navbar-nav mx-auto gap-3 fs-5 text-center">
            <li className="nav-item">
              <Link
                to="/"
                className={`nav-link hover-underline ${location.pathname === "/" ? "active" : ""}`}
              >
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link
                to="/about"
                className={`nav-link hover-underline ${location.pathname === "/about" ? "active" : ""}`}
              >
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link
                to="/projects"
                className={`nav-link hover-underline ${location.pathname === "/projects" ? "active" : ""}`}
              >
                Projects
              </Link>
            </li>
            <li className="nav-item">
              <Link
                to="/services"
                className={`nav-link hover-underline ${location.pathname === "/services" ? "active" : ""}`}
              >
                Services
              </Link>
            </li>
            <li className="nav-item">
              <Link
                to="/contact"
                className={`nav-link hover-underline ${location.pathname === "/contact" ? "active" : ""}`}
              >
                Contact
              </Link>
            </li>
          </ul>

          {/* Get a Quote Button */}
          <div className="d-lg-block d-flex justify-content-center mt-3 mt-lg-0">
             <Button text="Get a Quote" onClick={handleClick} icon={<MdEmail />} />
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import "swiper/css";
import "swiper/css/pagination";

import Header from './Component/Header/Header.jsx';
import Navbar from './Component/Navbar/Navbar.jsx';
import Home from './Pages/Home/Home.jsx';
import About from './Pages/About/About.jsx';
import Projects from './Pages/Projects/Projects.jsx';
import Services from './Pages/Services/Services.jsx';
import Contact from './Pages/Contact/Contact.jsx';
import Footer from './Component/Footer/Footer.jsx';
import GetInTouch from './Component/GetInTouch/GetInTouch.jsx';


function App() {
  return (
    <BrowserRouter>
      <Header />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />  
      </Routes>
      <GetInTouch />
      <Footer />
    </BrowserRouter>
  );
}

export default App;

import React from "react";
import Logo from "../assets/logo.png";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faTiktok,
} from "@fortawesome/free-brands-svg-icons";

const Footer = () => {
  return (
    <div className="mt-20 flex flex-col gap-6 px-6 lg:px-14 py-6">
      <div className="flex flex-col gap-8 lg:flex-row lg:justify-between lg:items-center">
        <div className="flex gap-4 flex-col">
          <Link to="/" onClick={() => window.scrollTo(0, 0)} >
            <img src={Logo} alt="" className="w-28" />
          </Link>
          <p className="lg:w-100">
            A renowned Ibadan-based fashion house dedicated to self-expression through elegant, eco-friendly, and custom-made clothing for men, women, and kids.
          </p>
        </div>
        <ul className="flex flex-col lg:flex-row gap-4 lg:gap-8 font-medium text-lg">
          <li
            className="transition duration-300 hover:text-primary"
            
          >
            <Link to="/" className="" onClick={() => window.scrollTo(0, 0)}>
              Home
            </Link>
          </li>
          <li
            className="transition duration-300 hover:text-primary"
            
          >
            <Link to="/" className="" onClick={() => window.scrollTo(0, 0)}>
              Products
            </Link>
          </li>
          <li
            className="transition duration-300 hover:text-primary"
            
          >
            <Link to="/" className="" onClick={() => window.scrollTo(0, 0)}>
              Collections
            </Link>
          </li>
          <li
            className="transition duration-300 hover:text-primary"
            
          >
            <Link to="/" className="" onClick={() => window.scrollTo(0, 0)}>
              Contact Us
            </Link>
          </li>
        </ul>
      </div>
      <hr className="border-grey" />
      <div className="flex flex-col gap-4 lg:flex-row lg:justify-between items-center">
        <div>
          <p>© 2026 Bonirah Koncept || All rights reserved</p>
        </div>
        <div className="flex gap-4">
          <a href="https://www.instagram.com/bonirahskonceptclothing/">
            <FontAwesomeIcon
              icon={faInstagram}
              className="text-2xl text-white bg-primary p-3 rounded-full hover:bg-secondary transition duaration-300"
            />
          </a>
          <a href="https://www.facebook.com/bonirahskoncept/">
            <FontAwesomeIcon
              icon={faFacebookF}
              className="text-2xl text-white bg-primary p-3 rounded-full hover:bg-secondary transition duaration-300"
            />
          </a>
          
        </div>
      </div>
    </div>
  );
};

export default Footer;

import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
} from "react-icons/fa";

import ContentWrapper from "../contentWrapper/ContentWrapper";

import "./style.scss";

const Footer = () => {
  return (
    <footer className="footer">
      <ContentWrapper>
        <div className="infoText">
          Your ultimate destination for movie exploration. Find, track, and
          enjoy your favorite movies and TV shows.
          <p>© {new Date().getFullYear()} CineScout. All Rights Reserved.</p>
        </div>
      </ContentWrapper>
    </footer>
  );
};

export default Footer;

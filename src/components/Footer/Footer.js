import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-wrapper">

        <p>
          © {new Date().getFullYear()} Prem Gore. All rights reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;
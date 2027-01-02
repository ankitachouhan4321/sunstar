import React, { useState } from "react";
import { Link } from "react-router-dom";
import FixedSocial from './FloatingSocial';

const Footer = ({
  logos = [],
  phone = "+91 95996 25784",
  email = "sunstar9599@gmail.com",
  address = "Plot No. 114, Pocket 1, I-Block, Sector 5, Bawana DSIDC, Delhi – 110039, India.",
  socialLinks = [],
}) => {

  const clientLogos = Array.from({ length: 14 }, (_, index) => ({
    src: `/img/cer/${index + 1}.png`,
    alt: `Sun Star client ${index + 1}`,
  }));

  const [paused, setPaused] = useState(false);

  const quickLinks = [
    { name: "Home", link: "/" },
    { name: "About Us", link: "/about" },
    { name: "Contact Us", link: "/contact" },
  ];

  const products = [
    {
      name: "Basket Strainers",
      link: "/",
    },
    {
      name: "Air Separator",
      link: "/",
    },
    {
      name: "Y Strainer",
      link: "/",
    },
    {
      name: "Pot Strainer",
      link: "/",
    },
    {
      name: "Air Receiver Tank",
      link: "/",
    },
    {
      name: "Duplex Strainer",
      link: "/",
    },
    {
      name: "Diffuser Valve",
      link: "/",
    },
    // {
    //   name: "Puddle Flanges",
    //   link: "/",
    // },
    // {
    //   name: "Filter Elements",
    //   link: "/",
    // },
    // {
    //   name: "Vessel Tank",
    //   link: "/",
    // },
    // {
    //   name: "Expansion Tank",
    //   link: "/",
    // },
  ];

  /* Repeat logos for seamless scrolling */

  const displayLogos = logos.length > 0 ? logos : clientLogos;

  const marqueeLogos = displayLogos.length
    ? Array.from(
      { length: Math.ceil(10 / displayLogos.length) },
      () => displayLogos
    ).flat()
    : [];

  return (

    <>

      <FixedSocial/>

      <footer
        className={`site-footer ${displayLogos.length > 0 ? "has-logo-marquee" : ""
          }`}
      >
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13985.76845729579!2d77.05077771464003!3d28.79589601355028!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390da9d43412ab49%3A0x88a3fe20a5862ae4!2sDSIIDC%20Industrial%20Area%2C%20Sector%201%2C%20Bawana%2C%20Delhi%2C%20110039!5e0!3m2!1sen!2sin!4v1798875169129!5m2!1sen!2sin"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          title="Sun Star Products Location"
        ></iframe>
      <div className="container">

        {/* ========================
                    Client Logo Marquee
                ======================== */}

          {/* ========================
    Client Logo Marquee
======================== */}


        

          {displayLogos.length > 0 && (

            <div className="footer-logo-ribbon">

              <div className="footer-marquee-viewport">

                <div
                  className={`footer-marquee-track ${paused ? "paused" : ""
                    }`}
                >

                  {[0, 1].map((group) => (

                    <div
                      className="footer-marquee-group"
                      key={group}
                      aria-hidden={group === 1}
                    >

                      {marqueeLogos.map((logo, index) => (

                        <div
                          className="footer-client-logo"
                          key={index}
                        >

                          <img
                            src={logo.src}
                            alt={
                              group === 0 &&
                                index < displayLogos.length
                                ? logo.alt
                                : ""
                            }
                            loading="lazy"
                          />

                        </div>

                      ))}

                    </div>

                  ))}

                </div>

              </div>

              {/* Pause & Play Button */}

              <button
                type="button"
                className="marquee-control"
                onClick={() => setPaused((prev) => !prev)}
                aria-label={
                  paused
                    ? "Play logo marquee"
                    : "Pause logo marquee"
                }
              >
                <i
                  className={`fa-solid ${paused ? "fa-play" : "fa-pause"
                    }`}
                ></i>
              </button>

            </div>

          )}

        {/* ========================
                    Main Footer
                ======================== */}

        <div className="footer-main">

          <div className="row g-4 g-lg-5">

            {/* About Company */}

            <div className="col-lg-4 col-md-6">

              <h3 className="footer-title">
                About Company
              </h3>

              <Link
                to="/"
                className="footer-brand"
              >
                <img
                  src="/img/logo.png"
                  alt="Sun Star Products"
                />
              </Link>

              <p className="footer-description">

                Established in 2011, Sun Star Products
                is a trusted manufacturer, supplier
                and trader of industrial filtration
                and piping solutions, committed to
                quality, innovation and customer
                satisfaction.

              </p>

              {/* Social Icons */}

              <div className="footer-social">

                {socialLinks.map((social, index) => (

                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                  >
                    <i className={social.icon}></i>
                  </a>

                ))}

              </div>

            </div>

            {/* Quick Links */}

            <div className="col-lg-2 col-md-6">

              <h3 className="footer-title">
                Quick Links
              </h3>

              <ul className="footer-links">

                {quickLinks.map((item, index) => (

                  <li key={index}>

                    <Link to={item.link}>
                      <i className="fa-solid fa-arrow-right"></i>
                      {item.name}
                    </Link>

                  </li>

                ))}

              </ul>

            </div>

            {/* Product Range */}

            <div className="col-lg-3 col-md-6">

              <h3 className="footer-title">
                Product Range
              </h3>

              <ul className="footer-links">

                {products.map((product, index) => (

                  <li key={index}>

                    <Link to={product.link}>
                      <i className="fa-solid fa-arrow-right"></i>
                      {product.name}
                    </Link>

                  </li>

                ))}

              </ul>

            </div>

            {/* Contact Section */}

              <div className="col-lg-3 col-md-6">

                <h3 className="footer-title">
                  Contact Now
                </h3>

                <ul className="footer-contact">

                  {/* Phone Number */}

                  {phone && (
                    <li>
                      <span className="footer-contact-icon">
                        <i className="fa-solid fa-phone"></i>
                      </span>

                      <a href={`tel:${phone.replace(/[^\d+]/g, "")}`}>
                        {phone}
                      </a>
                    </li>
                  )}

                  {/* Email Address */}

                  {email && (
                    <li>
                      <span className="footer-contact-icon">
                        <i className="fa-solid fa-envelope"></i>
                      </span>

                      <a href={`mailto:${email}`}>
                        {email}
                      </a>
                    </li>
                  )}

                  {/* Office Address */}

                  <li>
                    <span className="footer-contact-icon">
                      <i className="fa-solid fa-location-dot"></i>
                    </span>

                    <div>
                      <strong>Sun Star Products</strong>
                      <br />
                      {address}
                    </div>
                  </li>

                  {/* Business Timings */}

                  <li>
                    <span className="footer-contact-icon">
                      <i className="fa-solid fa-clock"></i>
                    </span>

                    <div>
                      <strong>Business Hours</strong>
                      <br />
                      Monday - Saturday
                      <br />
                      9:00 AM - 6:00 PM
                    </div>
                  </li>

                </ul>

              
              </div>

          </div>

        </div>

        {/* Copyright Section */}

          <div className="footer-bottom">

            <p>
              © {new Date().getFullYear()} Sun Star Products.
              All Rights Reserved. | Designed by{" "}
              <a
                href="https://viraladsmedia.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Viral Ads Media
              </a>
            </p>

          </div>
      </div>  

    </footer>

    </>
  );
};

export default Footer;
import React, { useState } from "react";

const FloatingSocial = () => {

    const [socialOpen, setSocialOpen] = useState(false);

    const whatsappNumber = "919599625784";
    const phoneNumber = "+919599625784";

    const socialLinks = [
        {
            name: "Facebook",
            icon: "fa-brands fa-facebook-f",
            className: "facebook",
            url: "https://www.facebook.com/sunstarproductss",
        },
        {
            name: "Instagram",
            icon: "fa-brands fa-instagram",
            className: "instagram",
            url: "https://www.instagram.com/sunstar_products/",
        },
        
        {
            name: "YouTube",
            icon: "fa-brands fa-youtube",
            className: "youtube",
            url: "https://www.youtube.com/@SunStar-p3y",
        },
    ];

    return (
        <div className="floating-contact-dock">

            {/* Social Media */}

            <div className="floating-social-wrapper">

                {socialOpen && (
                    <div
                        className="floating-social-panel"
                        id="floating-social-panel"
                    >
                        {socialLinks.map((item) => (
                            <a
                                key={item.name}
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`floating-brand-icon ${item.className}`}
                                title={item.name}
                                aria-label={item.name}
                            >
                                <i className={item.icon}></i>
                            </a>
                        ))}
                    </div>
                )}

                <button
                    type="button"
                    className="floating-contact-btn social-toggle"
                    onClick={() => setSocialOpen((prev) => !prev)}
                    aria-expanded={socialOpen}
                    aria-label="Toggle social media links"
                >
                    <span className="floating-contact-icon">
                        <i
                            className={
                                socialOpen
                                    ? "fa-solid fa-xmark"
                                    : "fa-solid fa-share-nodes"
                            }
                        ></i>
                    </span>

                    <span className="floating-contact-text">
                        Follow Us
                    </span>
                </button>

            </div>


            {/* WhatsApp Button */}

            <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                    "Hello Sun Star Products, I would like to enquire about your products."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="floating-contact-btn whatsapp-btn"
                title="Chat on WhatsApp"
                aria-label="Chat on WhatsApp"
            >
                <span className="floating-contact-icon">
                    <i className="fa-brands fa-whatsapp"></i>
                </span>

                <span className="floating-contact-text">
                    WhatsApp
                </span>
            </a>


            {/* Call Button */}

            <a
                href={`tel:${phoneNumber}`}
                className="floating-contact-btn call-btn"
                title="Call Now"
                aria-label="Call Now"
            >
                <span className="floating-contact-icon">
                    <i className="fa-solid fa-phone"></i>
                </span>

                <span className="floating-contact-text">
                    Call Now
                </span>
            </a>

        </div>
    );
};

export default FloatingSocial;
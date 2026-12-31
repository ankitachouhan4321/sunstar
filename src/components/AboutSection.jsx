import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const AboutSection = ({ phone = "", videoSrc = "" }) => {
    const modalRef = useRef(null);
    const videoRef = useRef(null);

    useEffect(() => {
        const modal = modalRef.current;

        if (!modal) return;

        const pauseVideo = () => {
            if (videoRef.current) {
                videoRef.current.pause();
                videoRef.current.currentTime = 0;
            }
        };

        modal.addEventListener("hidden.bs.modal", pauseVideo);

        return () => {
            modal.removeEventListener(
                "hidden.bs.modal",
                pauseVideo
            );
        };
    }, [videoSrc]);

    return (
        <>
            <section className="about-section section-padding">
                <div className="container">
                    <div className="row align-items-center g-5">

                        {/* Left Side Image Section */}

                        <div className="col-lg-6">

                            <div className="about-visual">

                                {/* Accent Border Frame */}

                                <div className="about-image-frame"></div>

                                {/* Main Image */}

                                <div className="about-main-image" data-aos="zoom-in">
                                    <img
                                        src="/img/about.png"
                                        alt="Industrial manufacturing professional"
                                        loading="lazy"
                                    />
                                </div>

                                {/* Experience Badge */}

                                <div className="about-experience">

                                    <i className="fa-solid fa-medal"></i>

                                    <h3>Since 2011</h3>

                                    <span>
                                        Industrial Experience
                                    </span>

                                </div>

                                {/* Small Overlapping Image */}

                                <div className="about-small-image" data-aos="zoom-in">

                                    <img
                                        src="/img/about2.png"
                                        alt="Industrial metal fabrication"
                                        loading="lazy"
                                    />

                                    {videoSrc && (
                                        <button
                                            type="button"
                                            className="about-play-btn"
                                            data-bs-toggle="modal"
                                            data-bs-target="#aboutVideoModal"
                                            aria-label="Play company video"
                                        >
                                            <i className="fa-solid fa-play"></i>
                                        </button>
                                    )}

                                </div>

                            </div>

                        </div>

                        {/* Right Side Content */}

                        <div className="col-lg-6">

                            <div className="about-content">

                                <span className="section-subtitle" data-aos="fade-left">
                                    About Sun Star 
                                </span>

                                <h2 className="section-title" data-aos="fade-left">
                                    Engineering Reliable Industrial Solutions Since 2011
                                </h2>

                                <p className="section-description" data-aos="fade-left">
                                    Established in 2011 and based in Delhi, India, Sun Star is a
                                    leading manufacturer, supplier and trader specializing in
                                    industrial filtration and piping solutions. Our extensive
                                    product range includes Pot Strainer Sediment Separator,
                                    Basket Type Strainer, Galvanized Puddle Flanges, Duplex
                                    Strainer and much more.
                                </p>

                                <p className="section-description" data-aos="fade-left">
                                    Committed to quality and innovation, we deliver durable and
                                    reliable industrial products through advanced manufacturing
                                    and strict quality controls. We prioritize customer satisfaction
                                    through customized solutions, competitive pricing and timely
                                    delivery, ensuring enhanced system performance and operational safety.
                                </p>

                                {/* Button and Contact */}

                                <div className="about-actions" data-aos="fade-up">

                                    <Link
                                        to="/about"
                                        className="common-btn"
                                    >
                                        Know More About Us
                                    </Link>

                                    {phone && (
                                        <div className="about-call">

                                            <div className="about-call-icon">
                                                <i className="fa-solid fa-phone-volume"></i>
                                            </div>

                                            <div className="about-call-info">

                                                <span>Call Us Now</span>

                                                <a href={`tel:${phone.replace(/[^\d+]/g, "")}`}>
                                                    {phone}
                                                </a>

                                            </div>

                                        </div>
                                    )}

                                </div>

                            </div>

                        </div>

                    </div>
                </div>
            </section>

            {/* Company Video Modal */}

            {videoSrc && (
                <div
                    className="modal fade"
                    id="aboutVideoModal"
                    ref={modalRef}
                    tabIndex="-1"
                    aria-labelledby="aboutVideoTitle"
                    aria-hidden="true"
                    data-aos=""
                >
                    <div className="modal-dialog modal-lg modal-dialog-centered">
                        <div className="modal-content">

                            <div className="modal-header">

                                <h5
                                    id="aboutVideoTitle"
                                    className="modal-title"
                                >
                                    Sun Star Products
                                </h5>

                                <button
                                    type="button"
                                    className="btn-close"
                                    data-bs-dismiss="modal"
                                    aria-label="Close"
                                ></button>

                            </div>

                            <div className="modal-body p-0">

                                <video
                                    ref={videoRef}
                                    className="w-100 d-block"
                                    src={videoSrc}
                                    controls
                                    playsInline
                                    preload="metadata"
                                />

                            </div>

                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default AboutSection;
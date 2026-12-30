import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
    return (
        <header className="site-header">

            {/* Top Header */}
            <div className="top-header">
                <div className="container">
                    <div className="top-header-inner">

                        <div className="top-header-left">
                            <i className="fa-solid fa-hashtag"></i>
                            Industrial Filtration Solutions Since 2011
                        </div>

                        <div className="top-header-right">

                            <a href="tel:+919599625784">
                                <i className="fa-solid fa-phone"></i>
                                +91 95996 25784
                            </a>

                            <span className="header-divider"></span>

                            <a href="mailto:sunstar9599@gmail.com">
                                <i className="fa-solid fa-envelope"></i>
                                sunstar9599@gmail.com
                            </a>

                           

                        </div>
                    </div>
                </div>
            </div>

            {/* Main Navbar */}
            <nav className="navbar navbar-expand-lg main-navbar">
                <div className="container-lg">

                    <Link to="/" className="navbar-brand col-lg-2 col-md-3 col-sm-3 col-4">
                        <img src="/img/logo.png" alt="Sun Star Products" className="img-fluid w-100" />
                    </Link>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#mainNavbar"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div
                        className="collapse navbar-collapse"
                        id="mainNavbar"
                    >
                        <ul className="navbar-nav mx-auto">

                            <li className="nav-item">
                                <NavLink className="nav-link" to="/" end>
                                    Home
                                </NavLink>
                            </li>

                            <li className="nav-item">
                                <NavLink className="nav-link" to="/about">
                                    About Us
                                </NavLink>
                            </li>

                            <li className="nav-item dropdown">
                                <button
                                    className="nav-link dropdown-toggle"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                >
                                    Our Product
                                </button>

                                <ul className="dropdown-menu">
                                    <li>
                                        <Link className="dropdown-item" to="/">
                                            Basket Strainers
                                        </Link>
                                    </li>
                                    <li>
                                        <Link className="dropdown-item" to="/">
                                            Air Separator
                                        </Link>
                                    </li>
                                    <li>
                                        <Link className="dropdown-item" to="/">
                                            Y Strainer
                                        </Link>
                                    </li>
                                    <li>
                                        <Link className="dropdown-item" to="/">
                                            Pot Strainer
                                        </Link>
                                    </li>
                                    <li>
                                        <Link className="dropdown-item" to="/">
                                            Air Receiver Tank
                                        </Link>
                                    </li>
                                    <li>
                                        <Link className="dropdown-item" to="/">
                                            Duplex Strainer
                                        </Link>
                                    </li>
                                    <li>
                                        <Link className="dropdown-item" to="/">
                                            Diffuser Valve
                                        </Link>
                                    </li>
                                    <li>
                                        <Link className="dropdown-item" to="/">
                                            Puddle Flanges
                                        </Link>
                                    </li>
                                    <li>
                                        <Link className="dropdown-item" to="/">
                                            Filter Elements
                                        </Link>
                                    </li>
                                    <li>
                                        <Link className="dropdown-item" to="/">
                                            Vessel Tank
                                        </Link>
                                    </li>
                                    <li>
                                        <Link className="dropdown-item" to="/">
                                            Expansion Tank
                                        </Link>
                                    </li>
                                </ul>
                            </li>

                            <li className="nav-item">
                                <NavLink className="nav-link" to="/contact">
                                    Contact
                                </NavLink>
                            </li>

                        </ul>

                        <div className="header-quote">
                            <Link to="/contact" className="common-btn common-btn-filled">
                                Get a Quote
                                <i className="fa-solid fa-arrow-right"></i>
                            </Link>
                        </div>

                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
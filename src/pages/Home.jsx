import React, { useEffect, useRef } from "react";
import Carousel from "bootstrap/js/dist/carousel"; 
import {Link} from 'react-router-dom';

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Pagination, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import AboutSection from "../components/AboutSection";
import CounterSection from '../components/CounterSection';

const products = [
    {
        id: 1,
        name: "Basket Strainers",
        image: "/img/cat-1.png",
        link: "/",
    },
    {
        id: 2,
        name: "Air Separator",
        image: "/img/cat-2.jpg",
        link: "/",
    },
    {
        id: 3,
        name: "Y Strainer",
        image: "/img/cat-3.jpg",
        link: "/",
    },
    {
        id: 4,
        name: "Pot Strainer",
        image: "/img/cat-4.jpg",
        link: "/",
    },
    {
        id: 3,
        name: "Air Receiver Tank",
        image: "/img/cat-5.jpg",
        link: "/",
    },
    {
        id: 4,
        name: "Duplex Strainer",
        image: "/img/cat-6.jpg",
        link: "/",
    },
    {
        id: 3,
        name: "Diffuser Valve",
        image: "/img/cat-7.jpg",
        link: "/",
    },
    {
        id: 4,
        name: "Puddle Flanges",
        image: "/img/cat-8.jpg",
        link: "/",
    },
    {
        id: 3,
        name: " Filter Elements",
        image: "/img/cat-9.jpg",
        link: "/",
    },
    {
        id: 4,
        name: "Vessel Tank",
        image: "/img/cat-10.jpg",
        link: "/",
    },
    {
        id: 3,
        name: "Expansion Tank",
        image: "/img/cat-11.jpg",
        link: "/",
    },
   
];

const industries = [
    {
        name: "Oil & Gas Industry",
        image: "/img/ind1.png",
    },
    {
        name: "Chemical & Petrochemical Plants",
        image: "/img/ind2.png",
    },
    {
        name: "Water & Wastewater Treatment",
        image: "/img/ind3.png",
    },
    {
        name: "Power & Energy Plants",
        image: "/img/ind4.png",
    },
    {
        name: "Food & Beverage Processing",
        image: "/img/ind5.png",
    },
    {
        name: "Fertilizer Manufacturing",
        image: "/img/ind6.png",
    },
    {
        name: "Paper & Pulp Industry",
        image: "/img/ind7.png",
    },
    {
        name: "Steel & Metal Processing",
        image: "/img/ind8.png",
    },
    {
        name: "Marine & Shipbuilding",
        image: "/img/ind9.png",
    },
    {
        name: "HVAC & Cooling Systems",
        image: "/img/ind10.png",
    },
    {
        name: "Mining & Mineral Processing",
        image: "/img/ind11.png",
    },
    {
        name: "Cement Manufacturing",
        image: "/img/ind12.png",
    },
    {
        name: "Textile Manufacturing",
        image: "/img/ind13.png",
    },
    {
        name: "Automotive & Engineering",
        image: "/img/ind14.png",
    },
    {
        name: "Industrial Process Plants",
        image: "/img/ind15.png",
    },
    {
        name: "Infrastructure & Construction",
        image: "/img/ind16.png",
    },
];


const featuredProducts = [
    {
        id: 1,
        name: "Reflective Safety Jackets",
        image: "/img/prod.jpg",
        slug: "reflective-safety-jackets",
        description: "High-visibility reflective safety jackets for construction, road work, and industrial workplace safety.",
    },
    {
        id: 2,
        name: "Barricade Cone",
        image: "/img/prod.jpg",
        slug: "barricade-cone",
        description:
            "Traffic barricade cone for marking construction sites, road work zones, restricted areas and temporary safety boundaries.",
    },
    {
        id: 3,
        name: "Caution Warning Tape",
        image: "/img/prod.jpg",
        slug: "caution-warning-tape",
        description: "Red and white caution tape with English and Hindi warning text for marking restricted and hazardous areas.",
    },
    {
        id: 4,
        name: "Full Body Protective Safety Gear",
        image: "/img/prod.jpg",
        slug: "full-body-protective-safety-gear",
        description: "Black body protection set with chest, shoulder, arm, thigh, and leg guards for impact protection.",
    },
    {
        id: 5,
        name: "Black Industrial Safety Glasses",
        image: "/img/prod.jpg",
        slug: "black-industrial-safety-glasses",
        description: "Black protective eyewear with dark lenses for suitable industrial and workplace applications.",
    },
    {
        id: 6,
        name: "Fall Arrester FF-800",
        image: "/img/prod.jpg",
        slug: "fall-arrester-ff-800",
        description: "Industrial rope grab fall arrester with metal locking mechanism for compatible fall protection systems.",
    }
];


const Home = () => {


    const carouselRef = useRef(null);

    const banners = [
        "/img/banner.png",
        "/img/banner.png",
        "/img/banner.png",
    ];

    useEffect(() => {
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        const carousel = new Carousel(carouselRef.current, {
            interval: reducedMotion ? false : 5000,
            ride: reducedMotion ? false : "carousel",
            pause: "hover",
            touch: true,
            wrap: true,
        });

        return () => {
            carousel.pause();
            carousel.dispose();
        };
    }, []);
  return (
    <>
      {/* hero-banner start */}

          <section className="home-banner">
              <div
                  id="homeBannerCarousel"
                  ref={carouselRef}
                  className="carousel slide carousel-fade"
                  aria-label="Sun Star banner slideshow"
              >
                  {/* Banner Indicators */}
                  <div className="carousel-indicators banner-indicators">
                      {banners.map((banner, index) => (
                          <button
                              key={banner}
                              type="button"
                              data-bs-target="#homeBannerCarousel"
                              data-bs-slide-to={index}
                              className={index === 0 ? "active" : ""}
                              aria-current={index === 0 ? "true" : undefined}
                              aria-label={`Slide ${index + 1}`}
                          />
                      ))}
                  </div>

                  {/* Banner Images */}
                  <div className="carousel-inner">
                      {banners.map((banner, index) => (
                          <div
                              key={banner}
                              className={`carousel-item ${index === 0 ? "active" : ""
                                  }`}
                          >
                              <img
                                  src={banner}
                                  className="d-block w-100 banner-image"
                                  alt={`Sun Star Banner ${index + 1}`}
                                  width="1920"
                                  height="800"
                              />
                          </div>
                      ))}
                  </div>
              </div>
          </section>

          {/* hero-banner end */}

          <AboutSection />

          {/* manufacturer start */}
          <section className="manufacture-section section-padding">

              <div className="container-fluid">

                  {/* Common Section Heading */}

                  <div className="manufacture-heading text-center">

                      <h2 className="section-title">
                          What We Manufacture
                      </h2>

                      <p className="section-description">
                          Explore our range of industrial filtration and piping products,
                          manufactured with precision engineering, superior quality
                          materials and advanced technology to deliver reliable
                          performance and long-lasting durability.
                      </p>

                  </div>

                  {/* Product Cards */}

                  <div className="row g-4 justify-content-center">

                      {products.map((product) => (

                          <div
                              className="col-12 col-sm-6 col-lg-2"
                              key={product.id}
                          >

                              <Link
                                  to={product.link}
                                  className="manufacture-card"
                              >

                                  {/* Product Image */}

                                  <div className="manufacture-image">

                                      <img
                                          src={product.image}
                                          alt={product.name}
                                          loading="lazy"
                                      />

                                  </div>

                                  {/* Product Name */}

                                  <div className="manufacture-card-content">

                                      <h3>{product.name}</h3>

                                      <span className="manufacture-arrow">
                                          <i className="fa-solid fa-arrow-right"></i>
                                      </span>

                                  </div>

                              </Link>

                          </div>

                      ))}

                  </div>

              </div>

          </section>

          {/* manufacturer end */}

          {/* industries start */}
          <section className="industries-section section-padding">
              <svg
                  width="0"
                  height="0"
                  className="industry-clip-defs"
                  aria-hidden="true"
              >
                  <defs>
                      <clipPath
                          id="industryCurve"
                          clipPathUnits="objectBoundingBox"
                      >
                          <path d="
                M 0,0
                H 0.65
                L 0.95,0.40
                Q 1.05,0.50 0.95,0.60
                L 0.65,1
                H 0
                Z
            " />
                      </clipPath>
                  </defs>
              </svg>

              <div className="container">

                  {/* Common Section Heading */}

                  <div className="industries-heading text-center">

                      <span className="section-subtitle">
                          Our Industrial Expertise
                      </span>

                      <h2 className="section-title">
                          Industries We Serve
                      </h2>

                      <p className="section-description">
                          We cater to a diverse range of industries with reliable
                          filtration and piping solutions designed to meet demanding
                          industrial applications, enhance operational efficiency
                          and ensure consistent performance.
                      </p>

                  </div>

                  {/* Industries Cards */}

                  <div className="row g-3 g-lg-4">

                      {industries.map((industry, index) => (

                          <div
                              className="col-12 col-sm-6 col-lg-4 col-xl-3"
                              key={index}
                          >

                              <div className="industry-card">

                                  <div className="industry-image">

                                      <img
                                          src={industry.image}
                                          alt=""
                                          loading="lazy"
                                      />

                                  </div>

                                  <div className="industry-content">

                                      <h3>{industry.name}</h3>

                                  </div>

                              </div>

                          </div>

                      ))}

                  </div>

              </div>

          </section>
          {/* industries end */}

          {/* ================= product-sec start ================= */}
          <section className="home-products-section py-5" id="product-sec">

              <div className="container">

                  {/* Section Heading */}
                  <div className="row align-items-end g-3 mb-4">

                      <div className="col-lg-8">
                          <div className="section-heading mb-0">
                              <span className="section-subtitle">
                                  Our Product Collection
                              </span>

                              <h2 className="section-title">
                                  Explore Our Featured Products
                              </h2>
                          </div>

                          <p className="home-products-intro mt-3 mb-0">
                              Discover welding equipment, accessories and industrial
                              safety products for workshops, fabrication units
                              and various industrial applications.
                          </p>
                      </div>

                      {/* Slider Navigation */}
                      <div className="col-lg-4">
                          <div className="d-flex gap-2 justify-content-lg-end">

                              <button
                                  type="button"
                                  className="home-products-prev"
                                  aria-label="Previous products"
                              >
                                  <i className="fa-solid fa-arrow-left"></i>
                              </button>

                              <button
                                  type="button"
                                  className="home-products-next"
                                  aria-label="Next products"
                              >
                                  <i className="fa-solid fa-arrow-right"></i>
                              </button>

                          </div>
                      </div>

                  </div>

                  {/* Products Slider */}
                  <Swiper
                      modules={[Navigation, Pagination, Autoplay]}
                      spaceBetween={24}
                      slidesPerView={1}
                      speed={700}
                      grabCursor={true}
                      autoplay={{
                          delay: 3500,
                          disableOnInteraction: false,
                          pauseOnMouseEnter: true,
                      }}
                      navigation={{
                          prevEl: ".home-products-prev",
                          nextEl: ".home-products-next",
                      }}
                      pagination={{
                          clickable: true,
                          el: ".home-products-pagination",
                      }}
                      breakpoints={{
                          576: {
                              slidesPerView: 2,
                              spaceBetween: 16,
                          },
                          992: {
                              slidesPerView: 3,
                              spaceBetween: 20,
                          },
                          1200: {
                              slidesPerView: 4,
                              spaceBetween: 24,
                          },
                      }}
                      className="home-products-slider"
                  >

                      {featuredProducts.map((product) => (
                          <SwiperSlide key={product.id}>

                              <article className="home-product-card h-100">

                                  {/* Product Image */}
                                  <div className="home-product-image">

                                      <Link to={`/products/${product.slug}`}>
                                          <img
                                              src={product.image}
                                              alt={product.name}
                                              loading="lazy"
                                          />
                                      </Link>

                                  </div>

                                  {/* Product Information */}
                                  <div className="home-product-content">

                                      <span className="home-product-category">
                                          {product.category}
                                      </span>

                                      <h3 className="home-product-name">
                                          <Link to={`/products/${product.slug}`}>
                                              {product.name}
                                          </Link>
                                      </h3>

                                      <p className="home-product-description">
                                          {product.description}
                                      </p>

                                      {/* Card Buttons */}
                                      <div className="home-product-actions">

                                          <Link to="/contact" className="common-btn common-btn-filled">
                                              Get a Quote
                                          </Link>

                                      </div>

                                  </div>

                              </article>

                          </SwiperSlide>
                      ))}

                  </Swiper>


                 

              </div>

          </section>
          {/* product-sec end */}

          <CounterSection/>

    </>
  )
}

export default Home

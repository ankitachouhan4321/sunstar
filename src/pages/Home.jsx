import React, { useEffect, useRef } from "react";
import Carousel from "bootstrap/js/dist/carousel";
import { Link } from 'react-router-dom';

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Pagination, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import AboutSection from "../components/AboutSection";
import CounterSection from '../components/CounterSection';

const certificates = Array.from({ length: 14 }, (_, index) => ({
    id: index + 1,
    image: `/img/cer/${index + 1}.png`,
}));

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
        image: "/img/cat-2.png",
        link: "/",
    },
    {
        id: 3,
        name: "Y Strainer",
        image: "/img/cat-3.png",
        link: "/",
    },
    {
        id: 4,
        name: "Pot Strainer",
        image: "/img/cat-4.png",
        link: "/",
    },
    {
        id: 3,
        name: "Air Receiver Tank",
        image: "/img/cat-5.png",
        link: "/",
    },
    {
        id: 4,
        name: "Duplex Strainer",
        image: "/img/cat-6.png",
        link: "/",
    },
    {
        id: 3,
        name: "Diffuser Valve",
        image: "/img/cat-7.png",
        link: "/",
    },
    {
        id: 4,
        name: "Puddle Flanges",
        image: "/img/cat-8.png",
        link: "/",
    },
    {
        id: 3,
        name: " Filter Elements",
        image: "/img/cat-9.png",
        link: "/",
    },
    {
        id: 4,
        name: "Vessel Tank",
        image: "/img/cat-10.png",
        link: "/",
    },
    {
        id: 3,
        name: "Expansion Tank",
        image: "/img/cat-11.png",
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
        name: "Buffer Tanks",
        image: "/img/prod/1.png",
        slug: "buffer-tanks",
        description:
            "Designed to store thermal energy, maintain stable water temperatures and improve the efficiency of heating and cooling systems.",
    },
    {
        id: 2,
        name: "Microbubble Air & Dirt Separator",
        image: "/img/prod/2.png",
        slug: "microbubble-air-and-dirt-separator",
        description:
            "Designed to remove microbubbles and dirt particles from circulating water, improving system efficiency and equipment reliability.",
    },
    {
        id: 3,
        name: "Hot Water Generators",
        image: "/img/prod/3.png",
        slug: "hot-water-generators",
        description:
            "Engineered to provide a reliable hot water supply for industrial, commercial and central heating applications.",
    },
    {
        id: 4,
        name: "Sun Star Range of Strainers",
        image: "/img/prod/4.png",
        slug: "sun-star-range-of-strainers",
        description:
            "Industrial strainers designed to remove unwanted particles and debris from pipelines, protecting equipment and ensuring efficient fluid flow.",
    },
    {
        id: 5,
        name: "Automatic Back Wash Strainers",
        image: "/img/prod/5.png",
        slug: "automatic-back-wash-strainers",
        description:
            "Automatic filtration solutions designed to remove accumulated impurities through a backwashing process, reducing manual cleaning requirements.",
    },
    {
        id: 6,
        name: "Suction Guide",
        image: "/img/prod/6.png",
        slug: "suction-guide",
        description:
            "Designed to remove dirt and debris, protect pumps and support reliable operation in HVAC and firefighting systems.",
    }
];

const manufacturingHighlights = [
    "Four Well-Equipped Manufacturing Workshops",
    "Advanced Machinery and Toolroom Facilities",
    "Strict Raw Material Inspection",
    "Experienced Engineers and Skilled Technicians",
    "Customized Industrial Manufacturing Solutions",
    "Quality-Focused Manufacturing Processes",
];

const Home = () => {


    const carouselRef = useRef(null);

    const banners = [
        "/img/banner.png",
        "/img/banner2.png",
        "/img/banner3.png",
    ];
    const banners2 = [
        "/img/bannershort.png",
        "/img/banner2short.png",
        "/img/banner3short.png",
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

            <section className="home-banner home1" id="home">
                <div
                    data-aos="fade-in"
                    data-aos-duration="1200"
                    data-aos-once="true"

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

            <section
                className="home-banner home2"
                id="home"
                data-aos="fade-in"
                data-aos-duration="1200"
                data-aos-once="true"
            >
                <div
                    id="homeBannerCarousel2"
                    ref={carouselRef}
                    className="carousel slide carousel-fade"
                    aria-label="Sun Star banner slideshow"
                >
                    {/* Banner Indicators */}
                    <div
                        className="carousel-indicators banner-indicators"
                        data-aos="fade-up"
                        data-aos-delay="400"
                        data-aos-duration="1000"
                    >
                        {banners2.map((banner, index) => (
                            <button
                                key={banner}
                                type="button"
                                data-bs-target="#homeBannerCarousel2"
                                data-bs-slide-to={index}
                                className={index === 0 ? "active" : ""}
                                aria-current={index === 0 ? "true" : undefined}
                                aria-label={`Slide ${index + 1}`}
                            />
                        ))}
                    </div>

                    {/* Banner Images */}
                    <div className="carousel-inner">
                        {banners2.map((banner, index) => (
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

            <section className="certificates-section py-lg-5 py-3">
                <div className="container pb-lg-5 py-3">

                    {/* Section Heading */}

                    <div className="certificates-heading text-center">

                        <h2 className="section-title">
                            Trusted and Approved by Leading Organizations
                        </h2>

                        <p>Our products have received approvals from leading government institutions and private sector organizations, reflecting our commitment to quality and reliability.</p>

                    </div>

                    {/* Certificates Grid */}

                    <div className="certificates-scroll">

                        {[
                            certificates.slice(0, Math.ceil(certificates.length / 2)),
                            certificates.slice(Math.ceil(certificates.length / 2))
                        ].map((row, rowIndex) => (

                            <div
                                className={`certificates-grid ${rowIndex === 1 ? "certificates-reverse" : ""
                                    }`}
                                key={rowIndex}
                            >

                                {row.map((certificate, index) => (

                                    <a
                                        key={certificate.id}
                                        href={certificate.image}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="certificate-card"
                                        aria-label={`View certificate ${certificate.id}`}
                                        style={{ "--logo-index": index }}
                                    >

                                        <div className="certificate-image">

                                            <img
                                                src={certificate.image}
                                                alt={`Sun Star certificate ${certificate.id}`}
                                                loading="lazy"
                                            />

                                            <span
                                                className="certificate-view-icon"
                                                aria-hidden="true"
                                            >
                                                <i className="fa-solid fa-expand"></i>
                                            </span>

                                        </div>

                                    </a>

                                ))}

                            </div>

                        ))}

                    </div>

                </div>
            </section>

            {/* manufacturer start */}
            <section className="manufacture-section section-padding">
                <div class="mid-img"> </div>
                <div className="container-lg">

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
                                className="col-6 col-sm-4 col-md-3 col-lg-2" data-aos="fade-up"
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

                                        {/* <span className="manufacture-arrow">
                                          <i className="fa-solid fa-arrow-right"></i>
                                      </span> */}

                                    </div>

                                </Link>

                            </div>

                        ))}

                    </div>

                </div>

            </section>

            {/* manufacturer end */}





            {/* ================= product-sec start ================= */}
            <section className="home-products-section py-5" id="product-sec">
                <div className="container">
                    {/* Section Heading */}
                    <div className="row align-items-end g-3 mb-4">
                        <div className="col-lg-8">
                            <div className="section-heading mb-0">
                                <span className="section-subtitle">
                                    Our Product Range
                                </span>

                                <h2 className="section-title">
                                    Explore Our Industrial Solutions
                                </h2>
                            </div>

                            <p className="home-products-intro mt-3 mb-0">
                                Discover our range of precision-engineered strainers,
                                separators, buffer tanks, hot water generators and
                                industrial filtration solutions designed for reliable
                                performance, operational efficiency and long-term durability.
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

                                            <a
                                                href={`https://wa.me/919599625784?text=${encodeURIComponent(
                                                    `Hello Sun Star Products,

I would like to enquire about ${product.name}.
Please share the product details and pricing.`
                                                )}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="common-btn common-btn-filled"
                                                title={`Enquire Now - ${product.name}`}
                                            >
                                                <i className="fa-brands fa-whatsapp"></i>
                                                Enquire Now
                                            </a>
                                        </div>

                                    </div>

                                </article>

                            </SwiperSlide>
                        ))}

                    </Swiper>




                </div>

            </section>
            {/* product-sec end */}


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
                                className="col-12 col-sm-6 col-lg-4 col-xl-3" data-aos="fade-up"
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

            <CounterSection />

            {/* ================= FAQ SECTION START ================= */}

            <section className="durga-faq-section py-5">
                <div className="container py-lg-4">

                    <div className="row align-items-start g-5">

                        {/* Left Heading */}

                        <div className="col-lg-5">
                            <div className="section-heading">

                                <span className="section-subtitle" data-aos="fade-right" >
                                    Frequently Asked Questions
                                </span>

                                <h2 className="section-title" data-aos="fade-right">
                                    Have Questions About Our Industrial Solutions?
                                </h2>

                            </div>

                            <p className="durga-faq-intro" data-aos="fade-up">
                                Find answers to common questions about our industrial
                                filtration products, manufacturing capabilities,
                                customized solutions and product enquiries.
                            </p>

                            <a data-aos="fade-up"
                                href="/"
                                className="common-btn common-btn-filled mt-3">
                                Contact Us
                                <i className="fa-solid fa-arrow-right"></i>
                            </a>

                        </div>


                        {/* Right FAQ Accordion */}

                        <div className="col-lg-7" data-aos="fade-left">

                            <div
                                className="accordion durga-faq-accordion"
                                id="durgaFaqAccordion"
                            >

                                {/* FAQ 1 */}

                                <div className="accordion-item">
                                    <h3 className="accordion-header">
                                        <button
                                            className="accordion-button"
                                            type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target="#durgaFaqOne"
                                            aria-expanded="true"
                                            aria-controls="durgaFaqOne"
                                        >
                                            What products does Sun Star Products manufacture?
                                        </button>
                                    </h3>

                                    <div
                                        id="durgaFaqOne"
                                        className="accordion-collapse collapse show"
                                        data-bs-parent="#durgaFaqAccordion"
                                    >
                                        <div className="accordion-body">
                                            Sun Star Products manufactures a range of
                                            industrial filtration and piping solutions,
                                            including buffer tanks, microbubble air and
                                            dirt separators, hot water generators, industrial
                                            strainers, automatic backwash strainers,
                                            suction guides and expansion tanks.
                                        </div>
                                    </div>
                                </div>


                                {/* FAQ 2 */}

                                <div className="accordion-item">
                                    <h3 className="accordion-header">
                                        <button
                                            className="accordion-button collapsed"
                                            type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target="#durgaFaqTwo"
                                            aria-expanded="false"
                                            aria-controls="durgaFaqTwo"
                                        >
                                            Do you offer customized manufacturing solutions?
                                        </button>
                                    </h3>

                                    <div
                                        id="durgaFaqTwo"
                                        className="accordion-collapse collapse"
                                        data-bs-parent="#durgaFaqAccordion"
                                    >
                                        <div className="accordion-body">
                                            Yes, Sun Star Products offers customized
                                            manufacturing solutions based on specific
                                            industrial requirements. Our experienced
                                            engineers and well-equipped manufacturing
                                            workshops help address different product sizes,
                                            technical specifications and application needs.
                                        </div>
                                    </div>
                                </div>


                                {/* FAQ 3 */}

                                <div className="accordion-item">
                                    <h3 className="accordion-header">
                                        <button
                                            className="accordion-button collapsed"
                                            type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target="#durgaFaqThree"
                                            aria-expanded="false"
                                            aria-controls="durgaFaqThree"
                                        >
                                            Which industries do Sun Star products serve?
                                        </button>
                                    </h3>

                                    <div
                                        id="durgaFaqThree"
                                        className="accordion-collapse collapse"
                                        data-bs-parent="#durgaFaqAccordion"
                                    >
                                        <div className="accordion-body">
                                            Our products serve a wide range of industries,
                                            including HVAC, air-conditioning and
                                            refrigeration, oil and gas, water treatment,
                                            power generation, petrochemicals, manufacturing
                                            and firefighting systems. Product suitability
                                            depends on the specific application and
                                            operating requirements.
                                        </div>
                                    </div>
                                </div>


                                {/* FAQ 4 */}

                                <div className="accordion-item">
                                    <h3 className="accordion-header">
                                        <button
                                            className="accordion-button collapsed"
                                            type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target="#durgaFaqFour"
                                            aria-expanded="false"
                                            aria-controls="durgaFaqFour"
                                        >
                                            How can I get a quotation for your products?
                                        </button>
                                    </h3>

                                    <div
                                        id="durgaFaqFour"
                                        className="accordion-collapse collapse"
                                        data-bs-parent="#durgaFaqAccordion"
                                    >
                                        <div className="accordion-body">
                                            You can request a quotation through our website
                                            enquiry form or contact our team directly.
                                            Share your product requirements, technical
                                            specifications, required quantity and delivery
                                            location so we can assist you with suitable
                                            product options and pricing.
                                        </div>
                                    </div>
                                </div>


                                {/* FAQ 5 */}

                                <div className="accordion-item">
                                    <h3 className="accordion-header">
                                        <button
                                            className="accordion-button collapsed"
                                            type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target="#durgaFaqFive"
                                            aria-expanded="false"
                                            aria-controls="durgaFaqFive"
                                        >
                                            Where is Sun Star Products located?
                                        </button>
                                    </h3>

                                    <div
                                        id="durgaFaqFive"
                                        className="accordion-collapse collapse"
                                        data-bs-parent="#durgaFaqAccordion"
                                    >
                                        <div className="accordion-body">
                                            Established in 2011, Sun Star Products is
                                            located at Plot No. 114, Pocket 1, I Block,
                                            Sector 5, Bawana DSIDC, Delhi – 110039, India.
                                            We serve industrial customers across India
                                            and international markets.
                                        </div>
                                    </div>
                                </div>

                            </div>

                        </div>

                    </div>

                </div>
            </section>

            {/* ================= FAQ SECTION END ================= */}



        </>
    )
}

export default Home

import React, { useEffect, useRef, useState } from "react";

const CounterSection = ({ customersServed = null }) => {

    const counterRef = useRef(null);
    const [progress, setProgress] = useState(0);

    const foundingYear = 2011;

    const yearsExperience = Math.max(
        0,
        new Date().getFullYear() - foundingYear - 1
    );

    const hasCustomerCount =
        Number.isFinite(customersServed) && customersServed > 0;

    const counters = [
        {
            value: 12,
            suffix: "+",
            label: "Product Categories",
        },
        {
            value: 20,
            suffix: "K+",
            label: "Happy Clients",
        },
        {
            value: 3,
            suffix: "",
            label: "Core Business Capabilities",
        },
    ];

    const features = [
        {
            icon: "fa-solid fa-tags",
            title: "Competitive Pricing",
        },
        {
            icon: "fa-solid fa-shield-halved",
            title: "Quality Assurance",
        },
        {
            icon: "fa-solid fa-gears",
            title: "Customized Industrial Solutions",
        },
        {
            icon: "fa-solid fa-industry",
            title: "Advanced Manufacturing",
        },
        {
            icon: "fa-solid fa-headset",
            title: "Dedicated Customer Support",
        },
        {
            icon: "fa-solid fa-truck-fast",
            title: "On-Time Delivery",
        },
    ];

    /* Working Counter Animation */

    useEffect(() => {

        let animationFrame;
        let observer;
        let started = false;

        const duration = 2000;

        const animate = () => {

            if (started) return;

            started = true;

            if (
                window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches
            ) {
                setProgress(1);
                return;
            }

            let startTime = null;

            const updateCounter = (timestamp) => {

                if (startTime === null) {
                    startTime = timestamp;
                }

                const elapsed = timestamp - startTime;

                const percentage = Math.min(
                    elapsed / duration,
                    1
                );

                const easing =
                    1 - Math.pow(1 - percentage, 3);

                setProgress(easing);

                if (percentage < 1) {
                    animationFrame =
                        requestAnimationFrame(updateCounter);
                }
            };

            animationFrame =
                requestAnimationFrame(updateCounter);
        };

        if ("IntersectionObserver" in window) {

            observer = new IntersectionObserver(
                ([entry]) => {

                    if (entry.isIntersecting) {
                        animate();
                        observer.disconnect();
                    }

                },
                { threshold: 0.15 }
            );

            if (counterRef.current) {
                observer.observe(counterRef.current);
            }

        } else {
            animate();
        }

        return () => {
            observer?.disconnect();
            cancelAnimationFrame(animationFrame);
        };

    }, []);

    const animatedNumber = (value, start = 0) => {
        return Math.round(
            start + (value - start) * progress
        );
    };

    return (
        <section className="counter-section section-padding">

            <div className="container">

                {/* Main Counter Section */}

                <div
                    className="counter-overview text-center"
                    ref={counterRef}
                >

                    <span className="section-subtitle">
                        Sun Star in Numbers
                    </span>

                    <div
                        data-aos="zoom-in"
                        className="main-counter"
                        aria-hidden="true"
                    >
                        {hasCustomerCount
                            ? animatedNumber(customersServed)
                                .toLocaleString("en-IN") + "+"
                            : animatedNumber(foundingYear, 2011)}
                    </div>

                    <span className="visually-hidden">
                        {hasCustomerCount
                            ? `${customersServed}+`
                            : foundingYear}
                    </span>

                    <div className="main-counter-line"></div>

                    <h2 className="section-title">
                        {hasCustomerCount
                            ? "Customers Served"
                            : "Established in Delhi, India"}
                    </h2>

                    <p className="section-description counter-description">

                        Sun Star Products is committed to delivering
                        reliable industrial filtration and piping
                        solutions through quality manufacturing,
                        innovative products and customer-focused service.

                    </p>

                    {/* Small Counters */}

                    <div className="row justify-content-center g-4 counter-row">

                        {counters.map((counter, index) => (

                            <div
                                className="col-12 col-sm-4"
                                key={index}
                            >

                                <div className="counter-item">

                                    <div
                                        className="counter-number"
                                        aria-hidden="true"
                                    >
                                        {animatedNumber(counter.value)}
                                        {counter.suffix}
                                    </div>

                                    <span className="visually-hidden">
                                        {counter.value}{counter.suffix}
                                    </span>

                                    <h3>{counter.label}</h3>

                                    <span className="counter-line"></span>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

                {/* Industrial Feature Cards */}

                <div className="row g-3 counter-features">

                    {features.map((feature, index) => (

                        <div
                            className="col-6 col-md-4 col-xl-2" data-aos="fade-up"
                            key={index}
                        >

                            <div className="counter-feature-card">

                                <div className="counter-feature-icon">
                                    <i
                                        className={feature.icon}
                                        aria-hidden="true"
                                    ></i>
                                </div>

                                <h3>{feature.title}</h3>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    );
};

export default CounterSection;
import React from "react";

const FixedSocial = () => {
    const socials = [
        {
            name: "YouTube",
            icon: "bi-youtube",
            link: "https://www.youtube.com/",
        },
        {
            name: "LinkedIn",
            icon: "bi-linkedin",
            link: "https://www.linkedin.com/",
        },
        {
            name: "Twitter",
            icon: "bi-twitter-x",
            link: "https://x.com/",
        },
        {
            name: "Facebook",
            icon: "bi-facebook",
            link: "https://www.facebook.com/",
        },
    ];

    return (
        <div className="fixed-social">
            {socials.map((social) => (
                <a
                    key={social.name}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                >
                    <i className={`bi ${social.icon}`}></i>
                </a>
            ))}
        </div>
    );
};

export default FixedSocial;
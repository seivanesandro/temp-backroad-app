import React from 'react';
// import PropTypes from 'prop-types'

const HeroComponent = ({
    title,
    text,
    href,
    link
}) => {
    return (
        <>
            <section className="hero" id="home">
                <div className="hero-banner">
                    <h1>{title}</h1>
                    <p>{text}</p>
                    <a
                        href={href}
                        className="btn hero-btn"
                    >
                        {link}
                    </a>
                </div>
            </section>
        </>
    );
};

HeroComponent.propTypes = {};

export default HeroComponent;

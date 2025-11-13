import React from 'react';
// import PropTypes from 'prop-types'

const AboutComponent = ({
    title,
    text,
    subtext,
    href,
    link
}) => {
    return (
        <>
            <article className="about-info">
                <h3>{title}</h3>
                <p>{text}</p>
                <p>{subtext}</p>
                <a
                    href={href}
                    rel="noreferrer"
                    className="btn"
                    diabled="true"
                >
                    {link}
                </a>
            </article>
        </>
    );
};

AboutComponent.propTypes = {};

export default AboutComponent;

import React from 'react';
// import PropTypes from 'prop-types'

const ServicesComponents = ({
    icon,
    title,
    text
}) => {
    return (
        <>
            <article className="service">
                <span className="service-icon">
                    <i className={icon}></i>
                </span>
                <div className="service-info">
                    <h4 className="service-title">
                        {title}
                    </h4>
                    <p className="service-text">
                        {text}
                    </p>
                </div>
            </article>
        </>
    );
};

ServicesComponents.propTypes = {};

export default ServicesComponents;

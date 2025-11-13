import React from 'react'
// import PropTypes from 'prop-types'

const SocialLink = ({
    href,
    title,
    classitem,
    icon
}) => {
    return (
        <>
            <li>
                <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    title={title}
                    className={classitem}
                >
                    <i className={icon}></i>
                </a>
            </li>
        </>
    );
};

SocialLink.propTypes = {}

export default SocialLink
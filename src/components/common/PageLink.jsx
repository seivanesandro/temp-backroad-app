import React from 'react'
// import PropTypes from 'prop-types'

const PageLink = ({ href, classitem, text }) => {
    return (
        <>
            <li>
                <a
                    href={href}
                    className={classitem}
                >
                    {text}
                </a>
            </li>
        </>
    );
};

PageLink.propTypes = {}

export default PageLink
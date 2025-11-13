import React from 'react';
// import PropTypes from 'prop-types'

const FooterComponent = ({ copy, rights }) => {
    return (
        <>
            <p className="copyright">
                {copy}
                <span id="date">
                    {rights}
                    {new Date().getFullYear()}
                </span>
            </p>
        </>
    );
};

FooterComponent.propTypes = {};

export default FooterComponent;

import React from 'react';
// import PropTypes from 'prop-types'

const Title = ({ title, subtitle }) => {
    return (
        <>
            <div className="section-title">
                <h2 className="fw-bold">
                    {title}{' '}
                    <span>{subtitle}</span>
                </h2>
            </div>
        </>
    );
};

Title.propTypes = {};

export default Title;

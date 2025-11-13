import React from 'react';
// import PropTypes from 'prop-types'
import logo from '../../images/logo.svg';
import PageLinks from '../common/PageLinks';
import SocialLinks from '../common/SocialLinks';

const Navbar = props => {
    return (
        <>
            {/*navbar */}
            <nav className="navbar">
                <div className="nav-center">
                    <div className="nav-header">
                        <img
                            src={logo}
                            className="nav-logo"
                            alt="backroads"
                        />
                        <button
                            type="button"
                            className="nav-toggle"
                            id="nav-toggle"
                        >
                            <i className="fas fa-bars"></i>
                        </button>
                    </div>
                    {/*nav links*/}
                    <PageLinks
                        classparent="nav-links"
                        classitem="nav-link"
                    />

                    {/*nav icons*/}
                    <SocialLinks classparent="nav-icons" classitem="nav-icon" />
                </div>
            </nav>
        </>
    );
};

Navbar.propTypes = {};

export default Navbar;

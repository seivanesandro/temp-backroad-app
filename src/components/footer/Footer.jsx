import React from 'react';
// import PropTypes from 'prop-types'
import {
    copyRights
} from '../../data/data';
import SocialLinks from '../common/SocialLinks';
import PageLinks from '../common/PageLinks';
import FooterComponent from './FooterComponent';

const Footer = props => {
    return (
        <>
            {/*footer */}
            <footer className="section footer">
                {/*nav links*/}
                <PageLinks
                    classparent="footer-links"
                    classitem="footer-link"
                />

                {/*nav icons*/}
                <SocialLinks
                    classparent="footer-icons"
                    classitem="footer-icon"
                />

                {copyRights.map(copyright => {
                    const { id } = copyright;
                    return (
                        <FooterComponent
                            key={id}
                            {...copyright}
                        />
                    );
                })}
            </footer>
        </>
    );
};

Footer.propTypes = {};

export default Footer;

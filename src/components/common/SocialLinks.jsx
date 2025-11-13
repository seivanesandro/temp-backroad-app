import React from 'react';
// import PropTypes from 'prop-types'
import { socialLinks } from '../../data/data'
import SocialLink from './SocialLink';

const SocialLinks = ({
    classparent,
    classitem
}) => {
    return (
        <>
            <ul className={classparent}>
                {socialLinks.map(link => {
                    const { id } = link;
                    return (
                        <SocialLink
                            key={id}
                            {...link}
                            classitem={classitem}
                        />
                    );
                })}
            </ul>
        </>
    );
};

SocialLinks.propTypes = {};

export default SocialLinks;

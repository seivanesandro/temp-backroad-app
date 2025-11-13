import React from 'react';
// import PropTypes from 'prop-types'
import PageLink from './PageLink';
import { pageLinks } from '../../data/data'

const PageLinks = ({
    classparent,
    classitem
}) => {
    return (
        <>
           <ul
                className={classparent}
                id="nav-links"
            >
                {pageLinks.map(link => {
                    return (
                        <PageLink
                            key={link.id}
                            {...link}
                            classitem={classitem}
                        />
                    );
                })}
            </ul>
        </>
    );
};

PageLinks.propTypes = {};

export default PageLinks;

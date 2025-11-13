import React from 'react';
import HeroComponent from './HeroComponent';
// import PropTypes from 'prop-types'

const Hero = props => {
    return (
        <>
            {/*section hero*/}
            <HeroComponent
                title="BackRoads app"
                href="#tours"
                text=" Lorem ipsum dolor sit amet
                        consectetur adipisicing
                        elit. Vitae explicabo
                        debitis est autem dicta."
                link="explore tours"
            />
        </>
    );
};

Hero.propTypes = {};

export default Hero;

import React from 'react';
//import PropTypes from 'prop-types'
import aboutImg from '../../images/about.jpeg';
import Title from '../common/Title';
import AboutComponent from './AboutComponent';

const About = props => {
    return (
        <>
            {/*section about info*/}
            <section
                className="section"
                id="about"
            >
                <Title
                    title="about"
                    subtitle="us"
                />

                <div className="section-center about-center">
                    <div className="about-img">
                        <img
                            src={aboutImg}
                            className="about-photo"
                            alt="awesome beach"
                        />
                    </div>
                    {/* about info */}
                    <AboutComponent
                        title="explore the difference"
                        text="Lorem ipsum, dolor sit
                            amet consectetur
                            adipisicing elit.
                            Aspernatur quisquam
                            harum nam cumque
                            temporibus explicabo
                            dolorum sapiente odio
                            unde dolor?"
                        subtext="Lorem ipsum, dolor sit
                            amet consectetur
                            adipisicing elit.
                            Aspernatur quisquam
                            harum nam cumque
                            temporibus explicabo
                            dolorum sapiente odio
                            unde dolor?"
                        href="#services"
                        link="read more"
                    />
                </div>
            </section>
        </>
    );
};

About.propTypes = {};

export default About;

import React from 'react';
import Title from '../common/Title';
import { tours } from '../../data/data';
import TourComponent from './TourComponent';
// import PropTypes from 'prop-types'

const Tour = props => {
    return (
        <>
            {/*section tours*/}
            <section
                className="section"
                id="tours"
            >
                <Title
                    title="featured"
                    subtitle="tours"
                />
                {/*featured section*/}
                <div className="section-center featured-center">
                    {/* tours articles */}
                    {tours.map(tour => {
                        const { id } = tour;
                        return (
                            <TourComponent
                                key={id}
                                {...tour}
                            />
                        );
                    })}
                </div>
            </section>
        </>
    );
};

Tour.propTypes = {};

export default Tour;

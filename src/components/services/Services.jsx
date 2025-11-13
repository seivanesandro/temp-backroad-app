import React from 'react';
import Title from '../common/Title';
import { services } from '../../data/data';
import ServicesComponents from './ServicesComponents';
// import PropTypes from 'prop-types'

const Services = props => {
    return (
        <>
            {/* section service */}
            <section
                className="section services"
                id="services"
            >
                <Title
                    title="our"
                    subtitle="services"
                />

                <div className="section-center services-center">
                    {/* services */}
                    {services.map(service => {
                        const { id } = service;
                        return (
                            <ServicesComponents
                                key={id}
                                {...service}
                            />
                        );
                    })}
                </div>
            </section>
        </>
    );
};

Services.propTypes = {};

export default Services;

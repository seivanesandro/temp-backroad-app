import React from 'react';
// import PropTypes from 'prop-types'

const TourComponent = ({
    img,
    title,
    date,
    info,
    icon,
    location,
    duration,
    price
}) => {
    return (
        <>
            <article className="tour-card">
                <div className="tour-img-container">
                    <img
                        src={img}
                        className="tour-img"
                        alt={title}
                    />
                    <p className="tour-date">
                        {date}
                    </p>
                </div>
                <div className="tour-info">
                    <div className="tour-title">
                        <h4>{title}</h4>
                    </div>
                    <p>{info}</p>
                    <div className="tour-footer">
                        <p>
                            <span>
                                <i
                                    className={
                                        icon
                                    }
                                ></i>
                            </span>{' '}
                            {location}
                        </p>
                        <p>{duration}</p>
                        <p>from ${price}</p>
                    </div>
                </div>
            </article>
        </>
    );
};

TourComponent.propTypes = {};

export default TourComponent;

import React from 'react';
import '../styles/WhyChoose.css';

const WhyChoose = () => {
    const benefits = [
        {
            icon: '🎯',
            title: 'Proven Reliability',
            description: 'Consistent attention to detail on every clean. We show up on time, every time.'
        },
        {
            icon: '🤝',
            title: 'Trusted Service',
            description: 'Fully insured with excellent references from hosts across Nashville.'
        },
        {
            icon: '💬',
            title: 'Clear Communication',
            description: 'Easy scheduling, quick responses, and photo updates after each clean.'
        },
        {
            icon: '🏡',
            title: 'Locally Owned',
            description: 'Family-owned Nashville business supporting our local community.'
        },
        {
            icon: '⭐',
            title: '5-Star Standards',
            description: 'Professional cleaning that protects and improves your review scores.'
        },
        {
            icon: '🧴',
            title: 'Eco-Friendly Products',
            description: 'Safe, effective cleaning products that are guest and pet friendly.'
        }
    ];

    return (
        <section id="why-choose" className="why-section">
            <div className="container">
                <div className="why-header">
                    <span className="why-tag">Why Hosts Trust Us</span>
                    <h2 className="why-heading">Your Success Is Our Priority</h2>
                    <p className="why-description">
                        We understand that your Airbnb's cleanliness directly impacts your reviews, 
                        bookings, and income. That's why we treat every property like our own.
                    </p>
                </div>

                <div className="benefits-grid">
                    {benefits.map((benefit, index) => (
                        <div key={index} className="benefit-box">
                            <div className="benefit-icon-circle">{benefit.icon}</div>
                            <h3 className="benefit-title">{benefit.title}</h3>
                            <p className="benefit-description">{benefit.description}</p>
                        </div>
                    ))}
                </div>

                <div className="guarantee-section">
                    <div className="guarantee-content">
                        <div className="guarantee-badge">💯 Our Guarantee</div>
                        <h3 className="guarantee-heading">100% Satisfaction Guaranteed</h3>
                        <p className="guarantee-text">
                            If you're not completely satisfied with our cleaning, we'll make it right or 
                            refund your money. No questions asked.
                        </p>
                        <a href="tel:615-806-0973" className="guarantee-button">Get Started Today</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChoose;

import React from 'react';
import '../styles/Services.css';

const Services = () => {
    const services = [
        {
            icon: '🔄',
            title: 'Full Turnover Cleaning',
            description: 'Complete property reset between guests for seamless transitions',
            features: ['Bedroom cleaning', 'Fresh linens', 'Dusting & vacuuming']
        },
        {
            icon: '🍳',
            title: 'Kitchen Deep Clean',
            description: 'Spotless appliances, sanitized surfaces, and sparkling countertops',
            features: ['Appliance cleaning', 'Counter sanitizing', 'Sink & faucets']
        },
        {
            icon: '🛁',
            title: 'Bathroom Sanitization',
            description: 'Hospital-grade cleaning for pristine, guest-ready bathrooms',
            features: ['Toilet & shower', 'Mirror polishing', 'Floor scrubbing']
        },
        {
            icon: '✨',
            title: 'Surface Sanitizing',
            description: 'Detailed bedroom resets with thorough surface disinfection',
            features: ['High-touch areas', 'Light switches', 'Door handles']
        },
        {
            icon: '🗑️',
            title: 'Trash & Presentation',
            description: 'Complete waste removal and final walkthrough inspection',
            features: ['Trash removal', 'Recycling', 'Final inspection']
        },
        {
            icon: '⚡',
            title: 'Flexible Scheduling',
            description: 'Same-day and last-minute availability for urgent turnovers',
            features: ['Same-day service', 'Emergency cleans', 'Flexible hours']
        }
    ];

    return (
        <section id="services" className="services-section">
            <div className="container">
                <div className="services-header">
                    <span className="services-tag">What We Offer</span>
                    <h2 className="services-heading">Complete Airbnb Cleaning Services</h2>
                    <p className="services-description">
                        Everything your short-term rental needs to impress every guest and earn 5-star reviews
                    </p>
                </div>

                <div className="services-list">
                    {services.map((service, index) => (
                        <div key={index} className="service-item">
                            <div className="service-icon-wrapper">
                                <span className="service-icon">{service.icon}</span>
                            </div>
                            <div className="service-content">
                                <h3 className="service-title">{service.title}</h3>
                                <p className="service-desc">{service.description}</p>
                                <ul className="service-features">
                                    {service.features.map((feature, idx) => (
                                        <li key={idx}>
                                            <span className="feature-check">✓</span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="services-cta">
                    <p className="cta-text">Need a custom cleaning plan?</p>
                    <a href="tel:615-806-0973" className="cta-button">Call 615-806-0973</a>
                </div>
            </div>
        </section>
    );
};

export default Services;

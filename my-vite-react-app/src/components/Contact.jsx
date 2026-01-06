import React from 'react';
import '../styles/Contact.css';

const Contact = () => {
    return (
        <section id="contact" className="contact-section">
            <div className="container">
                <div className="contact-wrapper">
                    <div className="contact-content">
                        <span className="contact-badge">Let's Get Started</span>
                        <h2 className="contact-heading">Ready for 5-Star Cleanliness?</h2>
                        <p className="contact-description">
                            Call or text us today to discuss your property's needs and get a customized 
                            cleaning plan that keeps your guests happy and your reviews glowing.
                        </p>
                        
                        <div className="contact-details">
                            <div className="detail-item">
                                <span className="detail-icon">📞</span>
                                <div className="detail-text">
                                    <div className="detail-label">Call or Text</div>
                                    <a href="tel:615-806-0973" className="detail-value">615-806-0973</a>
                                </div>
                            </div>
                            
                            <div className="detail-item">
                                <span className="detail-icon">⏰</span>
                                <div className="detail-text">
                                    <div className="detail-label">Response Time</div>
                                    <div className="detail-value">Within 2 Hours</div>
                                </div>
                            </div>
                            
                            <div className="detail-item">
                                <span className="detail-icon">📍</span>
                                <div className="detail-text">
                                    <div className="detail-label">Service Area</div>
                                    <div className="detail-value">Nashville & Surrounding</div>
                                </div>
                            </div>
                        </div>

                        <a href="tel:615-806-0973" className="contact-cta-button">
                            Get Your Free Quote
                        </a>
                    </div>
                    
                    <div className="contact-features">
                        <div className="feature-card">
                            <div className="feature-icon">✓</div>
                            <h3 className="feature-title">Same-Day Service Available</h3>
                            <p className="feature-desc">Last-minute bookings? We've got you covered.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">✓</div>
                            <h3 className="feature-title">Flexible Scheduling</h3>
                            <p className="feature-desc">Work around your guest check-ins and checkouts.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">✓</div>
                            <h3 className="feature-title">Photo Confirmation</h3>
                            <p className="feature-desc">Get proof of completion after every clean.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;

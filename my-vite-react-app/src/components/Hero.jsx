import React from 'react';
import '../styles/Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-background">
                <div className="hero-shape hero-shape-1"></div>
                <div className="hero-shape hero-shape-2"></div>
            </div>
            
            <div className="container">
                <div className="hero-grid">
                    <div className="hero-text">
                        <span className="hero-badge">Premium Airbnb Cleaning</span>
                        <h1 className="hero-heading">
                            Sparkling Clean Spaces.<br />
                            <span className="hero-highlight">Happy Guests.</span><br />
                            5-Star Reviews.
                        </h1>
                        <p className="hero-subtext">
                            Professional turnover cleaning that keeps your Airbnb booked and your guests
                            raving. Same-day service available in Nashville.
                        </p>
                        <div className="hero-actions">
                            <a href="tel:615-806-0973" className="hero-btn hero-btn-primary">
                                <span className="btn-icon">📞</span>
                                Call 615-806-0973
                            </a>
                            <a href="sms:615-806-0973" className="hero-btn hero-btn-secondary">
                                <span className="btn-icon">💬</span>
                                Text for Quote
                            </a>
                        </div>
                        <div className="hero-stats">
                            <div className="stat">
                                <div className="stat-number">100%</div>
                                <div className="stat-label">On Time</div>
                            </div>
                            <div className="stat">
                                <div className="stat-number">5.0★</div>
                                <div className="stat-label">Rated</div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="hero-visual">
                        <div className="hero-card hero-card-1">
                            <div className="card-icon">✨</div>
                            <div className="card-title">Deep Clean</div>
                            <div className="card-text">Every surface sanitized</div>
                        </div>
                        <div className="hero-card hero-card-2">
                            <div className="card-icon">⚡</div>
                            <div className="card-title">Fast Turnaround</div>
                            <div className="card-text">Same day available</div>
                        </div>
                        <div className="hero-card hero-card-3">
                            <div className="card-icon">🎯</div>
                            <div className="card-title">Guest Ready</div>
                            <div className="card-text">Perfection guaranteed</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;

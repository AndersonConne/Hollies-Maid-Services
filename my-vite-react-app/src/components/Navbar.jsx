import React from 'react';
import '../styles/Navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="container nav-container">
                <div className="logo">
                    <span className="logo-icon">✨</span>
                    <span className="logo-text">Hollie's Maid Service</span>
                </div>
                <div className="nav-links">
                    <a href="#services" className="nav-link">Services</a>
                    <a href="#why-choose" className="nav-link">Why Choose Us</a>
                    <a href="#contact" className="nav-link-cta">Get Quote</a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

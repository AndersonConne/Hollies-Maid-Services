import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">Hollie's Maid Service</div>
                    <a href="tel:615-806-0973" className="footer-phone">615-806-0973</a>
                </div>
                <p className="footer-copyright">&copy; 2026 Hollie's Maid Service. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;

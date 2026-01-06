import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyChoose from './components/WhyChoose';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App = () => {
    return (
        <div className="app">
            <Navbar />
            <Hero />
            <Services />
            <WhyChoose />
            <Contact />
            <Footer />
        </div>
    );
};

export default App;

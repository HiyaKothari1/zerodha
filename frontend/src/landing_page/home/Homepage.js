import React from 'react';
import Hero from './Hero';
import Stats from './Stats';
import Awards from './Awards';
import Education from './Education';
import Pricing from './Pricing';
import OpenAccount from '../OpenAccount';
import Footer from '../Footer';
function Homepage() {
    return (
        <div>
            <Hero />
            <Awards />
            <Stats />
            <Pricing />
            <Education />
            <OpenAccount />
            <Footer />
        </div>
    );
}
export default Homepage;
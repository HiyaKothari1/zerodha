import React from 'react';
function Hero() {
    return ( 
    <div className='container py-5'>
        <div className='row text-center'>
            <img src='images/homeHero.png' alt='hero' className='img-fluid mb-4' />
            <h1 className='display-4'>Invest in everything</h1>
            <p>Start your investment journey with us today.</p>
            <div className='d-flex justify-content-center'>
                <button className='btn btn-primary btn-lg px-4 w-auto'>Sign Up now </button>
            </div>

        </div>  
         
    </div> )
}

export default Hero;
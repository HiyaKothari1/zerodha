import React from 'react';
function Awards() {
    return (
        <div className='container mt-5'>
            <div className='row mt-'>
                <div className='col-6'>
                    <img src='images/largestBroker.svg' alt='awards' className='img-fluid mb-4 width-90' />
                </div>
                <div className='col-6'>
                    <h1 className='display-4 mt-4 mb-6'>Largest Stock Broker in India</h1>
                    <p className='mb-5'>We are proud to be recognized as the largest stock broker in India, serving millions of satisfied customers.</p>
                    <ul className='mb-5 mt-5' >
                        <div className='row mt-4 mb-5'>
                            <div className='col-6'>
                                <li className='mb-2'>Trusted by millions of investors</li>
                                <li className='mb-2'>Wide range of investment options</li>
                                <li className='mb-2'>Cutting-edge technology </li>
                            </div>
                            <div className='col-6'>
                               
                                <li className='mb-2'>Exceptional customer support</li>
                                <li className='mb-2'>Commitment to transparency </li>
                                <li className='mb-2'>Continuous innovation </li>
                            </div>
                        </div>
                    </ul>
                    <img src='images/pressLogos.png' alt='award' className='img-fluid mt-4' style={{ maxWidth: '90%', height: 'auto' }} />
                </div>
            </div>
        </div>

    );
}

export default Awards;
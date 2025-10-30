import React from 'react';

function Awards() {
    return ( 
    <>
    <div style={{marginBottom:"10rem"}} className='container w-100 mt-5'>
        <div className='row align-items-center m-auto'>
            <div className='col'>
                <img src="../media/images/largestBroker.svg"></img>
            </div>
            <div className='col'>
                <h2>Largest stock broker in India</h2>
                <p>2+ million Zerodha clients contribute to over 15% of all retail order volumes in India daily by tradin and investin in:</p>
                <div className='row align-items-center mt-5'>
                    <ul className='col'>
                        <li className='mb-3'>Futures options</li>
                        <li className='mb-3'>Commodity derivatives</li>
                        <li className='mb-3'>Current derivatives</li>
                    </ul>
                    <ul className='col'>
                        <li className='mb-3'>Stocks & IPOs</li>
                        <li className='mb-3'>Direct mutual funds</li>
                        <li className='mb-3'>Bonds and</li>
                    </ul>
                </div>
                <img className='w-75' src="../media/images/pressLogos.png"></img>
            </div>
        </div>
    </div>
    
    </>
    );
}

export default Awards;
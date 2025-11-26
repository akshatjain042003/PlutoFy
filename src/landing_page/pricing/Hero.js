import React from 'react';


function Hero() {
    return (
        <>
            <div style={{ marginTop: "6rem", marginBottom: "10rem" }} className='container'>
                <div style={{marginBottom: "10rem"}} className='row g-2 text-center'>
                    <h2 style={{ color: "#44444E" }}>Charges</h2>
                    <p className='fs-4 text-muted'> List of all charges and taxes</p>
                </div>
                <div className='row g-5'>
                    <div className='col g-5 text-center'>
                        <img className='w-75 mb-4' src='/media/images/pricing0.svg'></img>
                        <h2 className=' mb-4'>Free equity delivery</h2>
                        <p  className='fs-5'>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
                    </div>
                    <div className='col text-center'>
                        <img className='w-75 mb-4' src='/media/images/intradayTrades.svg'></img>
                        <h2 className=' mb-4'>Intraday and F&O trades</h2>
                        <p className='fs-5'>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
                    </div>
                    <div className='col text-center'>
                        <img className='w-75 mb-4' src='/media/images/pricing0.svg'></img>
                        <h2 className=' mb-4'>Free direct MF</h2>
                        <p  className='fs-5'>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
                    </div>
                </div>
            </div>

        </>
    );
}

export default Hero;
import React from 'react';
function Hero() {
    return (
        <>
            <div style={{marginBottom:"10rem"}} className='d-flex flex-column w-100% align-items-center'>
                <img style={{width:"50%", margin:"4rem"}} className="img-fluid " src='../media\Images\homeHero.png'></img>
                <h1 className='mt-5'>Invest in everything</h1>
                <p className='mb-5 fs-2 '>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
                <button style={{width:"15%", height:"20%"}} className='btn btn-primary btn-lg'>Signup For Free</button>
            </div>
        </>
    );
}

export default Hero;
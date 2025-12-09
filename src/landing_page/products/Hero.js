import React from 'react';

function Hero() {
    return (
        <>
            <div style={{ marginTop: "6rem", marginBottom: "10rem" }} className='container'>
                <div className='row g-2 text-center'>
                    <h2 style={{ color: "#44444E" }}>Plutofy Product</h2>
                    <p className='fs-4 text-muted'> Sleek, modern, and intuitive trading platforms</p>
                    <p className='text-muted'>Check out our <a href='#' className='text-decoration-none'>investment offerings → </a></p>
                </div>
            </div>
        </>
    );
}

export default Hero;
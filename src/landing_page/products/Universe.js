import React from 'react';

function Universe() {
    return (
        <div className='container text-center' style={{ marginTop: "5rem", marginBottom: "5rem" }}>
            <h4 style={{ marginBottom: "6rem" }}>Want to know more about our technology stack? Check out the Plutofy.tech blog.</h4>
            <div className='row '>
                <h2 className='mb-5'>The Plutofy Universe</h2>
                <h5>Extend your trading and investment experience even further with our partner platforms.</h5>
            </div>
            <div className='row row-cols-3 g-5 mt-5 text-muted'>
                <div className='col'>
                    <img className='mb-4' style={{ width: "15rem" }} src="media/images/zerodhaFundhouse.png"></img>
                    <p className='fs-5 text-muted'>Our asset management venture
                        that is creating simple and transparent index
                        funds to help you save for your goals.
                    </p>
                </div>
                <div className='col'>
                    <img className='mb-4' style={{ width: "15rem" }} src="media/images/sensibullLogo.svg"></img>
                    <p className='fs-5 text-muted'>Our asset management venture
                        that is creating simple and transparent index
                        funds to help you save for your goals.
                    </p>
                </div>
                <div className='col'>
                    <img className='mb-4' style={{ width: "10rem" }} src="media/images/tijori.svg"></img>
                    <p className='fs-5 text-muted'>Our asset management venture
                        that is creating simple and transparent index
                        funds to help you save for your goals.
                    </p>
                </div>
                <div className='col mb-5'>
                    <img className='mb-4' style={{ width: "15rem" }} src="media/images/streakLogo.png"></img>
                    <p className='fs-5 text-muted'>Our asset management venture
                        that is creating simple and transparent index
                        funds to help you save for your goals.
                    </p>
                </div>
                <div className='col mb-5'>
                    <img className='mb-4' style={{ width: "15rem" }} src="media/images/smallcaseLogo.png"></img>
                    <p className='fs-5 text-muted'>Our asset management venture
                        that is creating simple and transparent index
                        funds to help you save for your goals.
                    </p>
                </div>
                <div className='col mb-5' >
                    <img className='mb-4' style={{ width: "10rem" }} src="media/images/dittoLogo.png"></img>
                    <p className='fs-5 text-muted'>Our asset management venture
                        that is creating simple and transparent index
                        funds to help you save for your goals.
                    </p>
                </div>
                <button style={{ width: "15%", height: "20%" }} className='m-auto btn btn-primary btn-lg'>Signup For Free</button>
            </div>
        </div>
    );
}

export default Universe;
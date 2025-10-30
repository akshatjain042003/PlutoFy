import React from 'react';
function Pricing() {
    return (
        <div style={{marginBottom:"9rem"}} className='container'>
            <div className='row'>
                <div className='col-5'>
                    <h4 className='mb-4'>Unbeatable pricing</h4>
                    <p className='text-muted'>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                    <a href='' style={{textDecoration:"none"}}>See pricing <i class="fa-solid fa-arrow-right"></i></a>
                </div>
                <div className='col-7'>
                    <div className='row '>
                        <div className='col position-relative'>
                            <img style={{width:"8rem"}} src="/media/images/pricing0.svg"></img>
                            <p  className='text-muted'style={{ fontSize: "10px", position: "absolute", top: "2.5rem", left: "7.5rem", width:"4rem" }} > Free account opening</p>
                        </div>
                        <div className='col position-relative'>
                            <img style={{width:"8rem"}} src="/media/images/pricing0.svg"></img>
                            <p className='text-muted' style={{ fontSize: "10px", position: "absolute", top: "2.5rem", left: "7.5rem", width:"7rem" }} > Free equity delivery and direct mutual funds</p>
                        </div>
                        <div className='col position-relative'>
                            <img style={{width:"8rem"}}  src="/media/images/intradayTrades.svg"></img>
                            <p className='text-muted' style={{ fontSize: "10px", position: "absolute", top: "2.5rem", left: "8.5rem", width:"4rem" }} >  Intraday and F&O</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Pricing;
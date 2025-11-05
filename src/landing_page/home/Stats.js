import React from 'react';

function Stats() {
    return (
        <div style={{marginBottom:"10rem"}} className='container '>
            <div className='row'>
                <div className='col-5 '>
                    <div className='container g-4'>
                        <h4>Trust with confidence</h4>
                        <div className='row my-5'>
                            <h5>Customer-first always</h5>
                            <p className='text-muted'>That's why 1.6+ crore customers trust Plutofy with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>
                        </div>
                        <div className='row my-5'>
                            <h5>No spam or gimmicks</h5>
                            <p className='text-muted'>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. <a href='' style={{textDecoration:"none"}}>Our philosophies.</a></p>
                        </div>
                        <div className='row my-5'>
                            <h5>The Plutofy universe</h5>
                            <p className='text-muted'>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
                        </div>
                        <div className='row my-5'>
                            <h5>Do better with money</h5>
                            <p className='text-muted'>With initiatives like <a href='' style={{textDecoration:"none"}}>Nudge</a> and <a href='' style={{textDecoration:"none"}}>Kill Switch</a>, we don't just facilitate transactions, but actively help you do better with your money.</p>
                        </div>
                    </div>

                </div>
                <div className='col-7 '>
                    <img className='w-100' src='media/images/ecosystem.png'></img>
                    <div className='my-5 mx-5'>
                    <a href='' style={{textDecoration:"none"}} className='mx-5'>Explore Our Products <i className="fa-solid fa-arrow-right"></i></a>
                    <a href='' style={{textDecoration:"none"}} className=''>Try Kit Demo <i className="fa-solid fa-arrow-right "></i></a>
                    </div>
                </div>
            </div>
            <div className='row'>
                <img className='w-75 m-auto'  src="../media/images/pressLogos.png"></img>
            </div>
        </div>
    );
}

export default Stats;
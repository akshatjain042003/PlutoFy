import React from 'react';

function CreateTicket() {
    return (
        <div className='container'>
            <div className='row'>
                <div className='col-7'>
                    <div className='mt-3 row g-5'>
                        <div className='d-flex align-items-center'>
                            <i style={{color:'blue'}} class="fa-solid fa-plus fs-5 me-5"></i>
                            <h4>Account Openting</h4>
                            <i style={{color:'blue'}} class="fa-solid fa-angle-down ms-auto fs-5"></i>
                        </div>
                        <div className='d-flex align-items-center'>
                            <i style={{color:'blue'}} class="fa-solid fa-user fs-5 me-5"></i>
                            <h4>Your Zerodha Account</h4>
                            <i style={{color:'blue'}} class="fa-solid fa-angle-down ms-auto fs-5 "></i>
                        </div>
                        <div className='d-flex align-items-center'>
                            <i style={{color:'blue'}} class="fa-brands fa-uikit fs-5 me-5"></i>
                            <h4>Kite</h4>
                            <i style={{color:'blue'}} class="fa-solid fa-angle-down ms-auto fs-5"></i>
                        </div>
                        <div className='d-flex align-items-center'>
                           <i style={{color:'blue'}} class="fa-solid fa-indian-rupee-sign fs-5 me-5"></i>
                            <h4>Funds</h4>
                            <i style={{color:'blue'}} class="fa-solid fa-angle-down ms-auto fs-5 "></i>
                        </div>
                        <div className='d-flex align-items-center'>
                            <i style={{color:'blue'}} class="fa-brands fa-searchengin fs-5 me-5"></i>
                            <h4>Console</h4>
                            <i style={{color:'blue'}} class="fa-solid fa-angle-down ms-auto fs-5 "></i>
                        </div>
                        <div className='d-flex align-items-center'>
                            <i style={{color:'blue'}} class="fa-solid fa-coins fs-5 me-5"></i>
                            <h4>Coin</h4>
                            <i style={{color:'blue'}} class="fa-solid fa-angle-down ms-auto fs-5 "></i>
                        </div>
                    </div>
                </div>
                <div style={{marginLeft:"6rem"}} className='col-4 mt-5'>
                    <div className='row g-3'>
                        <ul  className='fs-5 mb-5'>
                            <a href=''><li>Latest Intraday leverages and Square-off timings</li></a>
                            <a href=''><li> Surveillance measure on scrips - November 2025</li></a>
                        </ul>

                        <h5>Quick Links</h5>
                        <ol className='ms-3 fs-5 '>
                            <a className='text-decoration-none' href=''><li className='mb-4'>Track account opening</li></a>
                            <a className='text-decoration-none' href=''><li className='mb-4'>Track segment activation</li></a>
                            <a className='text-decoration-none' href=''><li className='mb-4'>Intraday margins</li></a>
                            <a className='text-decoration-none' href=''><li className='mb-4'>Kite user manual</li></a>
                            <a className='text-decoration-none' href=''><li className='mb-4'>Learn how to create a ticket</li></a>
                        </ol>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CreateTicket;
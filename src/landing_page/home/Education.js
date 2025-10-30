import React from 'react';
function Education() {
    return ( 
        <div style={{marginBottom:"10rem"}} className='container w-100 mt-5'>
        <div className='row align-items-center m-auto fs-6'>
            <div className='col-6'>
                <img className='w-75' src="../media/images/education.svg"></img>
            </div>
            <div className='col-6'>
                <h4>Free and open market education</h4>
                <div className='row gy-1 my-4'>
                    <p className="text-muted">Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                    <a style={{textDecoration:"none"}} href=''>Varsity <i class="fa-solid fa-arrow-right"></i></a>
                </div>
                <div className='row gy-1'>
                    <p className="text-muted">TradingQ&A, the most active trading and investment community in India for all your market related queries</p>
                    <a style={{textDecoration:"none"}} href=''>TradingQ&A <i class="fa-solid fa-arrow-right"></i></a>
                </div>
                
                
            </div>
        </div> 
    </div>
     );
}

export default Education;
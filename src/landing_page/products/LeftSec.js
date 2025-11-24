import React from 'react';

function LeftSec({imageUrl,productName,productDescription, tryDemo ,learnMore,googlePlay,appStore}) {
    return (
        <div style={{marginTop:"10rem"}} className='container '>
            <div className='row'>
                <div className='col-8'>
                    <img className='w-75' src={imageUrl}></img>
                </div>
                <div className='col-4 mt-5 g-5'>
                    <div className='row g-3'>
                        <h2 className='text-muted'>{productName}</h2>
                        <p className='fs-5'>{productDescription}</p>
                        <div className='fs-5'>
                            <a href={tryDemo} style={{ textDecoration: "none" }} className='me-5'>Try demo<i className="fa-solid fa-arrow-right"></i></a>
                            <a href={learnMore} style={{ textDecoration: "none" }}>Learn more<i className="fa-solid fa-arrow-right "></i></a>
                        </div>
                        <div className='mt-3'>
                            <a href={googlePlay} className='me-5'><img src='/media/images/googlePlayBadge.svg'></img></a>
                            <a href={appStore}><img src='/media/images/appstoreBadge.svg'></img></a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LeftSec;
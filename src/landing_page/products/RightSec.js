import React from 'react';

function RightSec({imageUrl,productName,productDescription,learnMore}) {
    return ( 
        <div style={{marginTop:"10rem"}} className='container'>
            <div className='row'>
                <div className='col-4 mt-5 g-5 '>
                    <div className='row g-3'>
                        <h2 className='text-muted'>{productName}</h2>
                        <p className='fs-5'>{productDescription}</p>
                        <div className='fs-5'>
                            <a href={learnMore} style={{ textDecoration: "none" }}>Learn more<i className="fa-solid fa-arrow-right "></i></a>
                        </div>
                    </div>
                </div>
                <div className='col-8 m-auto text-end'>
                    <img className='w-75' src={imageUrl}></img>
                </div>
            </div>
        </div>
     );
}

export default RightSec;
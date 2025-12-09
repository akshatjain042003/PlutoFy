import React from 'react';

function Hero() {
    return (
        <div className='container '>
            <div className='d-flex justify-content-between mb-5'>
                <h1>Support Portal</h1>
                <button style={{fontSize:"1.25rem", paddingRight:"15px", paddingLeft:"15px"}} className='btn btn-primary '>My Tickets</button>
            </div>
            <span class="search-box mb-5">
               <form class="form-inline">
                <input class="form-control mr-sm-2" type="search" placeholder="Search" aria-label="Search"/>
                <button class="btn btn-outline-success my-2 my-sm-0" type="submit">Search</button>
            </form>
            </span>
        </div>
        
      );
}

export default Hero;
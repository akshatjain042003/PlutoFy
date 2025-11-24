import React from 'react';
import { Link } from 'react-router-dom';
function NotFound() {
    return (
        <div style={{ marginBottom: "10rem" }} className='d-flex flex-column w-100% align-items-center'>
            <h1 className='mt-5'>404 Not Found</h1>
            <p className='mb-5 fs-2 '>Sorry, the page does not exist! </p>
            
        </div>
    );
}

export default NotFound;
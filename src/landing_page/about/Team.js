import React from 'react';

function Team() {
    return (
        <>
            <div className='container mt-5'>
                <div className='row'>
                    <h2 className='text-center fs-4 mb-5'>People</h2>
                    <div className='col text-center'>
                        <img className='w-50 rounded-circle' src='media/images/akshat.jpg'></img>
                        <p className='mt-4 '>Akshat Jain</p>
                        <p className='text-muted'>Developer</p>

                    </div>
                    <div className='col mt-5 fs-6'>
                        <p>Akshat bootstrapped and founded PlutoFy in 2010 to overcome the hurdles he faced during his journey of learning and building projects as a web developer. Today, PlutoFy is helping learners strengthen their coding fundamentals and explore real-world development.</p>

                        <p>He is a passionate web developer with a forward-thinking approach toward tech and education.</p>

                        <p>Connect on <a target='__blank' href='https://www.instagram.com/akshat9416?igsh=Y2V6aThoemNmYTMx' className='text-decoration-none'>Instagram</a>/ <a target='__blank' href='https://www.linkedin.com/in/akshat-jain-aj2005?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app' className='text-decoration-none'>LinkedIn</a></p>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Team;
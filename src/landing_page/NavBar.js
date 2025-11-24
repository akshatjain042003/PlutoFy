import React from 'react';
import { Link } from 'react-router-dom';
function NavBar() {
    return (
        <div className='container sticky-top mb-5'>
            <nav className="navbar navbar-expand-lg navbar-light bg-light">
                <Link to={"/"} className="navbar-brand" href="#"><img src='media/images/navbar-logo.png' className='w-25 h-25'></img></Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNavDropdown">
                    <ul className="navbar-nav gap-4">
                        <li className="nav-item active">
                            <Link to={"/signup"} className="nav-link" href="#">Signup </Link>
                        </li>
                        <li className="nav-item">
                            <Link to={"/about"} className="nav-link" href="#">About</Link>
                        </li>
                        <li className="nav-item">
                            <Link to={"/product"} className="nav-link" href="#">Products</Link>
                        </li>
                        <li className="nav-item">
                            <Link to={"/pricing"} className="nav-link" href="#">Pricing</Link>
                        </li>
                        <li className="nav-item">
                            <Link to={"/support"} className="nav-link" href="#">Support</Link>
                        </li>
                        <li className="nav-item dropdown">
                            <a className="nav-link text-dark" href="#" id="navbarDropdownMenuLink" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                <i class="fa-solid fa-bars"></i>
                            </a>
                            <div className="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
                                <a className="dropdown-item" href="#">Action</a>
                                <a className="dropdown-item" href="#">Another action</a>
                                <a className="dropdown-item" href="#">Something else here</a>
                            </div>
                        </li>
                    
                    </ul>
                </div>
            </nav>
        </div>
    );
}

export default NavBar;
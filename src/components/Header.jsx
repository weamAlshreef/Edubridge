import React from 'react';
import { FaArrowRightLong } from 'react-icons/fa6';

export default function Header() {
    return (
    <header id='header'>
        <nav className='navbar'>
            <a href="#" className='logo'>Edubridge</a>
            <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#">Product</a></li>
                <li><a href="#">Pricing</a></li>
                <li><a href="#">Contact</a></li>
            </ul>
            <div className="account">
                <a href="#" className='login'>Login</a>
                <a href="#" className='btn-join'>
                    Join Us <span><FaArrowRightLong /></span>
                    </a>
            </div>
        </nav>
    </header>
)
}

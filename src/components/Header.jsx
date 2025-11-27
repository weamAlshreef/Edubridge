import React from 'react';
import { FaArrowRightLong } from 'react-icons/fa6';

export default function Header() {
    return (
    <header id='header'>
        <nav className='navbar'>
            <a href="#" className='logo'>Edubridge</a>
            <ul>
                <li><a href="./Home">Home</a></li>
                <li><a href="./Courses">Courses</a></li>
                <li><a href="./Reviews">Reviews</a></li>
                <li><a href="./JoinUs">Contact</a></li>
            </ul>
            <div className="account">
                <a href="./JoinUs" className='login'>Login</a>
                <a href="./JoinUs" className='btn-join'>
                    Join Us <span><FaArrowRightLong /></span>
                    </a>
            </div>
        </nav>
    </header>
)
}

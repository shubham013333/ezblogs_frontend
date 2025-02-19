import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './styles/Navbar.css';

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <nav className="navbar">
            <div className="navbar-logo">
            Coder<span className='navbar-f'>10x</span>
            </div>
            <div className={`navbar-links ${isOpen ? 'active' : ''}`}>
                <ul>
                    <li><button type="submit" className="subscribe-btn">Subscribe</button></li>
                    <li><Link to="/blog">Blogs</Link></li>
                    <li><Link to="/blog">Portfolio</Link></li>
                </ul>
                    
    
            </div>
            <div className="navbar-hamburger" onClick={toggleMenu}>
                <i className={isOpen ? "fas fa-times" : "fas fa-bars"}></i>
            </div>
        </nav>
    );
}

export default Navbar;

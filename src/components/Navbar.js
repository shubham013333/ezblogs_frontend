import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './styles/Navbar.css';

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const closeMenu = () => {
        setIsOpen(false);
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                {/* Logo */}
                <div className="navbar-logo">
                    Coder<span className="navbar-f">10x</span>
                </div>

                {/* Menu Links */}
                <div className={`navbar-links ${isOpen ? 'active' : ''}`}>
                    <ul>
                        <li>
                           <Link
                            to="/blog"
                            className="subscribe-btn"
                            onClick={closeMenu}
                        >
                            Explore
                        </Link>
                        </li>
                        <li>
                            <Link to="/" onClick={closeMenu}>Home</Link>
                        </li>
                        <li>
                           <li>
    <a
        href="https://thinkvireo.com/"
        onClick={closeMenu}
    >
        Think Vireo
    </a>
</li>
                        </li>
                    </ul>
                </div>

                {/* Hamburger Icon */}
                <div className="navbar-hamburger" onClick={toggleMenu}>
                    {isOpen ? '✖' : '☰'}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;

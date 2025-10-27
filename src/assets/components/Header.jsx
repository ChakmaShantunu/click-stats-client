import React from 'react';
import { NavLink } from 'react-router';

const Header = () => {
    return (
        <div>
            <nav className='space-x-4'>
                <NavLink to='/'>Home</NavLink>
                <NavLink to='/dashboard'>Dashboard</NavLink>
            </nav>
        </div>
    );
};

export default Header;
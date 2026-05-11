import { div, nav } from 'motion/react-client';
import React from 'react';
import { Link, NavLink } from 'react-router';
import ProFastLogo from '../ProFastLogo/ProFastLogo';
import useAuth from '../../../hooks/useAuth';

const NavBar = () => {
    const {user, logOut} = useAuth();
    const navItems = <>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/coverage">Coverage</Link></li>
        <li><Link to="/sendParcel">Send Parcel</Link></li>
        <li><Link to="/beArider">Be a Rider</Link></li>
        <li>{
            user && 
            <>
            <Link to="/dashboard">Dashboard</Link>
            </>
        }
        </li>
    </>

    const handleLogOut = () => {
        logOut()
        .then((result) => {
            console.log(result)
        }).catch((error) => {
            console.log(error)
        });

    }
    return (
        <div className='p-4'>
            <div className="navbar bg-white max-w-6xl mx-auto  rounded-2xl shadow-sm">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content text-black rounded-box z-1 mt-3 w-52 p-2 shadow">
                       {navItems}
                    </ul>
                </div>
                <ProFastLogo className="text-black"></ProFastLogo>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal text-black px-1">
                   {navItems}
                </ul>
            </div>
            <div className="navbar-end">
               { user ? <button onClick={handleLogOut} className="btn bg-[#CAEB66] text-black border-[#CAEB66] rounded-xl hover:bg-[#b8d65a]">Logout</button> : 
               <>
               <NavLink to="/register" className="btn bg-white text-black mr-4 border-[#CAEB66] rounded-xl hover:bg-[#b8d65a]">Register</NavLink>
                <NavLink to="/login" className="btn bg-[#CAEB66] text-black border-[#CAEB66] rounded-xl hover:bg-[#b8d65a]">Login</NavLink>
               </>
               }
            </div>
        </div>
        </div>
    );
};

export default NavBar;
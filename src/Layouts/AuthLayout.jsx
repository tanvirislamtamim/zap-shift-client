import React from 'react';
import { Outlet } from 'react-router';
import authImg from '../assets/authImage.png';
import ProFastLogo from '../Pages/Shared/ProFastLogo/ProFastLogo';

const AuthLayout = () => {
    return (
        <div className="bg-[#f8fafb] min-h-screen flex flex-col">
            {/* Top Logo Section */}
            <div className='p-6 md:p-10 ml-0 md:ml-4'>
                <ProFastLogo />
            </div>

            {/* Main Content Wrapper */}
            <div className="flex-grow flex items-center justify-center p-4">
                <div className="container max-w-6xl mx-auto">
                    <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-20">
                        
                        

                        {/* Left Side: Form Content (Outlet) */}
                        <div className='flex-1 w-full max-w-md flex justify-center lg:justify-start'>
                            <div className="w-full">
                                <Outlet />
                            </div>
                        </div>

                        {/* Right Side: Image Section (Desktop-e Agey thakbe jodi tumi row-reverse chao) */}
                        <div className='flex-1 hidden md:flex justify-center items-center'>
                            <div className="relative">
                                {/* Subtle background glow effect */}
                                <div className="absolute -inset-4 bg-[#CAEB66] opacity-20 blur-2xl rounded-full"></div>
                                <img
                                    src={authImg}
                                    alt="Authentication Visual"
                                    className="relative max-w-md w-full rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-transform duration-500 hover:scale-[1.02]"
                                />
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            
            {/* Simple Footer/Bottom Space */}
            <div className="p-6 text-center text-gray-400 text-sm">
                © {new Date().getFullYear()} ProFast. All rights reserved.
            </div>
        </div>
    );
};

export default AuthLayout;
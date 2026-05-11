import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import {
    FaThLarge, FaTruck, FaFileInvoice, FaStore,
    FaTags, FaMapMarkedAlt, FaCog, FaLock,
    FaQuestionCircle, FaSignOutAlt, FaBell, FaChevronDown,
    FaUserEdit,
    FaSearchLocation,
    FaHome,
    FaMotorcycle,
    FaHourglassHalf
} from 'react-icons/fa';
import ProFastLogo from '../Pages/Shared/ProFastLogo/ProFastLogo';
import useAuth from '../hooks/useAuth';
import { FaMoneyBill } from 'react-icons/fa6';


const DashBoardLayout = () => {
    const { user } = useAuth();
    const brandColor = "#CAEB66";

    const menuItems = [
        {
            label: 'MENU', items: [
                { name: 'Home', path: '/', icon: <FaHome /> },
                { name: 'My Parcels', path: '/dashboard/myParcels', icon: <FaTruck /> },
                { name: 'Payment History', path: '/dashboard/paymentHistory', icon: <FaMoneyBill /> },
                { name: 'Track a Parcel', path: '/dashboard/track', icon: <FaSearchLocation /> },
                { name: 'Active Rider', path: '/dashboard/activeRiders', icon: <FaMotorcycle /> },
                { name: 'Pending Rider', path: '/dashboard/pendingRiders', icon: <FaHourglassHalf /> },

            ]
        },
        {
            label: 'GENERAL', items: [
                { name: 'Settings', path: '/dashboard/profile', icon: <FaCog /> },
                { name: 'Change Password', path: '/dashboard/change-password', icon: <FaLock /> },
                { name: 'Help', path: '/dashboard/help', icon: <FaQuestionCircle /> },
            ]
        }
    ];

    return (
        <div className="drawer lg:drawer-open bg-[#F4F7FA]">
            <input id="dashboard-drawer" type="checkbox" className="drawer-toggle" />

            {/* Main Content Area */}
            <div className="drawer-content flex flex-col min-h-screen">

                {/* Top Header Navbar */}
                <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-4 md:px-8 sticky top-0 z-40">
                    <div className="flex items-center gap-4">
                        <label htmlFor="dashboard-drawer" className="btn btn-square btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="w-6 h-6 stroke-black">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
                            </svg>
                        </label>
                        <div className="hidden lg:block">
                            {/* Chobir moto hamburger icon jodi proyojon hoy */}
                            <button className="text-gray-500 text-xl"><FaThLarge className="opacity-20" /></button>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 md:gap-6">
                        <button className="btn btn-circle btn-ghost bg-gray-50 text-gray-500 relative">
                            <FaBell />
                            <span className="badge badge-xs badge-error absolute top-3 right-3 border-none h-2 w-2"></span>
                        </button>
                        <div className="flex items-center gap-3 border-l pl-6">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-bold text-black leading-tight">{user?.displayName || "Tanvir"}</p>
                                <p className="text-[11px] text-gray-400 font-medium lowercase italic">Sender</p>
                            </div>
                            <div className="avatar">
                                <div className="w-10 rounded-full ring-1 ring-gray-200">
                                    <img src={user?.photoURL || "https://i.ibb.co/m096m9m/user.png"} alt="User" />
                                </div>
                            </div>
                            <FaChevronDown className="text-gray-400 text-xs cursor-pointer" />
                        </div>
                    </div>
                </header>

                {/* Dynamic Page Content */}
                <main className="p-4 md:p-8">
                    <Outlet />
                </main>
            </div>

            {/* Sidebar */}
            <div className="drawer-side z-50">
                <label htmlFor="dashboard-drawer" className="drawer-overlay"></label>
                <div className="w-72 min-h-full bg-white flex flex-col">

                    {/* Sidebar Logo */}
                    <div className="p-8 pb-4">
                        <div className="scale-110 origin-left">
                            <ProFastLogo />
                        </div>
                    </div>

                    {/* Navigation Menu */}
                    <div className="flex-grow px-4 mt-6">
                        {menuItems.map((section, idx) => (
                            <div key={idx} className="mb-8">
                                <h3 className="px-4 text-[11px] font-bold text-gray-400 tracking-[0.2em] mb-4 uppercase">
                                    {section.label}
                                </h3>
                                <ul className="space-y-1">
                                    {section.items.map((item) => (
                                        <li key={item.path}>
                                            <NavLink
                                                to={item.path}
                                                className={({ isActive }) =>
                                                    `flex items-center gap-4 px-4 py-3 rounded-lg font-bold text-sm transition-all duration-200 ${isActive
                                                        ? `text-black`
                                                        : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
                                                    }`
                                                }
                                                style={({ isActive }) => isActive ? { backgroundColor: brandColor } : {}}
                                            >
                                                <span className="text-lg opacity-80">{item.icon}</span>
                                                {item.name}
                                            </NavLink>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    {/* Logout Button */}
                    <div className="p-6 border-t border-gray-50">
                        <button className="flex items-center gap-4 px-4 py-3 w-full text-gray-500 font-bold text-sm hover:text-red-500 transition-colors">
                            <FaSignOutAlt className="text-lg" />
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashBoardLayout;
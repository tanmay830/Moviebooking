import { Link, useNavigate } from 'react-router-dom';
import { Search, User, LogOut } from 'lucide-react';

const Navbar = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center shadow-lg sticky top-0 z-50">
            <div className="flex items-center gap-6">
                <Link to="/" className="text-3xl font-extrabold text-red-600 tracking-tighter">FilmHolic</Link>
                <div className="relative hidden md:block">
                    <input
                        type="text"
                        placeholder="Search for movies..."
                        className="bg-gray-800 text-sm px-4 py-2 rounded-full w-64 focus:outline-none focus:ring-2 focus:ring-red-500 pl-10"
                    />
                    <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
                </div>
            </div>

            <div className="flex items-center gap-4">
                {user ? (
                    <div className="flex items-center gap-6">
                        <div className="flex flex-col text-right">
                            <span className="text-gray-200 font-semibold text-sm">Hi, {user.name}</span>
                            <span className="text-gray-500 text-xs">Member</span>
                        </div>
                        <div className="h-8 w-[1px] bg-gray-700"></div>
                        <Link to="/my-bookings" className="text-sm text-gray-300 hover:text-white transition">My Bookings</Link>
                        <div className="flex gap-4">
                            <Link to="/help" className="text-sm text-gray-400 hover:text-white transition">Help</Link>
                            <Link to="/contact" className="text-sm text-gray-400 hover:text-white transition">Contact</Link>
                        </div>
                        <Link to="/profile">
                            <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-white font-bold">
                                {user.name[0]}
                            </div>
                        </Link>
                        <button onClick={handleLogout} className="text-gray-400 hover:text-red-500 transition">
                            <LogOut className="w-5 h-5" />
                        </button>
                    </div>
                ) : (
                    <div className="flex gap-4">
                        <Link to="/login" className="hover:text-red-400">Login</Link>
                        <Link to="/register" className="bg-red-600 px-4 py-1.5 rounded-md hover:bg-red-700 transition">Sign Up</Link>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;

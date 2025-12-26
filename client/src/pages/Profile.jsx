import { useNavigate } from 'react-router-dom';
import { CreditCard, User, LogOut } from 'lucide-react';

const Profile = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    if (!user) return <div className="text-white text-center mt-10">Please Login</div>;

    return (
        <div className="container mx-auto px-4 py-8 max-w-2xl">
            <h2 className="text-3xl font-bold text-white mb-8 border-b border-gray-700 pb-4">My Profile</h2>

            {/* User Details */}
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg mb-8 flex items-center gap-6">
                <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                    {user.name[0]}
                </div>
                <div>
                    <h3 className="text-2xl font-bold text-white">{user.name}</h3>
                    <p className="text-gray-400">{user.email}</p>
                    <span className="inline-block bg-gray-700 text-xs px-2 py-1 rounded mt-2 uppercase">{user.role}</span>
                </div>
            </div>

            {/* Saved Cards */}
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <CreditCard className="text-red-500" /> Saved Cards
            </h3>
            <div className="grid gap-4 mb-8">
                <div className="bg-gradient-to-r from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-700 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10"><CreditCard size={100} color="white" /></div>
                    <p className="text-gray-400 text-sm mb-4">HDFC Bank Credit Card</p>
                    <p className="text-white text-xl font-mono tracking-widest mb-4">**** **** **** 4242</p>
                    <div className="flex justify-between text-gray-400 text-xs uppercase">
                        <span>Card Holder</span>
                        <span>Expires</span>
                    </div>
                    <div className="flex justify-between text-white text-sm font-semibold">
                        <span>{user.name}</span>
                        <span>12/28</span>
                    </div>
                </div>
                <button className="text-red-500 text-sm font-semibold hover:underline">+ Add New Card</button>
            </div>

            <button onClick={handleLogout} className="w-full bg-gray-700 text-white py-3 rounded-lg font-bold hover:bg-red-600 transition flex items-center justify-center gap-2">
                <LogOut size={20} /> Logout
            </button>

        </div>
    );
};

export default Profile;

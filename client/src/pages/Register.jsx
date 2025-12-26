import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/auth/register', formData);
            navigate('/login');
        } catch (err) {
            alert(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900">
            <div className="bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-md">
                <h2 className="text-3xl font-bold text-white mb-6 text-center">Create Account</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-gray-400 mb-1">Name</label>
                        <input type="text" name="name" onChange={handleChange} className="w-full bg-gray-700 text-white rounded p-2 focus:ring-2 focus:ring-red-500 outline-none" required />
                    </div>
                    <div>
                        <label className="block text-gray-400 mb-1">Email</label>
                        <input type="email" name="email" onChange={handleChange} className="w-full bg-gray-700 text-white rounded p-2 focus:ring-2 focus:ring-red-500 outline-none" required />
                    </div>
                    <div>
                        <label className="block text-gray-400 mb-1">Password</label>
                        <input type="password" name="password" onChange={handleChange} className="w-full bg-gray-700 text-white rounded p-2 focus:ring-2 focus:ring-red-500 outline-none" required />
                    </div>
                    <button type="submit" className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700 transition font-semibold">Sign Up</button>
                </form>
                <p className="mt-4 text-center text-gray-400">
                    Already have an account? <Link to="/login" className="text-red-500 hover:underline">Login</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;

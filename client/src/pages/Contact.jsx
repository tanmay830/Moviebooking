import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Contact Us</h2>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Contact Info */}
                <div className="space-y-6">
                    <div className="bg-gray-800 p-6 rounded-lg flex items-start gap-4">
                        <div className="bg-red-600 p-3 rounded-full text-white"><Phone /></div>
                        <div>
                            <h3 className="text-xl font-bold text-white">Phone</h3>
                            <p className="text-gray-400">+91 98765 43210</p>
                        </div>
                    </div>
                    <div className="bg-gray-800 p-6 rounded-lg flex items-start gap-4">
                        <div className="bg-red-600 p-3 rounded-full text-white"><Mail /></div>
                        <div>
                            <h3 className="text-xl font-bold text-white">Email</h3>
                            <p className="text-gray-400">support@filmholic.com</p>
                        </div>
                    </div>
                    <div className="bg-gray-800 p-6 rounded-lg flex items-start gap-4">
                        <div className="bg-red-600 p-3 rounded-full text-white"><MapPin /></div>
                        <div>
                            <h3 className="text-xl font-bold text-white">Address</h3>
                            <p className="text-gray-400">123 Cinema Street, Mumbai, India</p>
                        </div>
                    </div>
                </div>

                {/* Form */}
                <form className="bg-gray-800 p-8 rounded-lg space-y-4">
                    <h3 className="text-2xl font-bold text-white mb-4">Send a Message</h3>
                    <input type="text" placeholder="Your Name" className="w-full bg-gray-700 text-white p-3 rounded focus:outline-none focus:ring-2 focus:ring-red-500" />
                    <input type="email" placeholder="Your Email" className="w-full bg-gray-700 text-white p-3 rounded focus:outline-none focus:ring-2 focus:ring-red-500" />
                    <textarea placeholder="Message" rows="4" className="w-full bg-gray-700 text-white p-3 rounded focus:outline-none focus:ring-2 focus:ring-red-500"></textarea>
                    <button className="w-full bg-red-600 text-white py-3 rounded font-bold hover:bg-red-700 transition">Send Message</button>
                </form>
            </div>
        </div>
    );
};

export default Contact;

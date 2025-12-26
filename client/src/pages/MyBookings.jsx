import { useEffect, useState } from 'react';
import { QrCode } from 'lucide-react';

const MyBookings = () => {
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        // Load bookings from localStorage
        const myBookings = JSON.parse(localStorage.getItem('myBookings') || '[]');
        setBookings(myBookings);
    }, []);

    if (!bookings.length) {
        return (
            <div className="container mx-auto px-4 py-8">
                <h2 className="text-3xl font-bold text-white mb-6">My Bookings</h2>
                <div className="text-center text-gray-400 mt-20">
                    <p className="text-xl">No bookings found.</p>
                    <p className="text-sm mt-2">Book your first movie ticket to see it here!</p>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h2 className="text-3xl font-bold text-white mb-6">My Bookings</h2>
            <div className="space-y-4">
                {bookings.map(booking => (
                    <div key={booking.id} className="bg-gray-800 p-6 rounded-lg flex flex-col md:flex-row justify-between items-center shadow-lg border-l-4 border-red-500">
                        <div className="flex-1">
                            <h3 className="text-2xl font-bold text-white mb-2">{booking.movie.title}</h3>
                            <p className="text-gray-400">{booking.theatre.name} | {booking.theatre.location}</p>
                            <div className="mt-2 flex gap-4 text-sm text-gray-300">
                                <span className="bg-gray-700 px-2 py-1 rounded">{new Date(booking.showDate).toLocaleDateString()}</span>
                                <span className="bg-gray-700 px-2 py-1 rounded">{booking.showTime}</span>
                            </div>
                            <p className="mt-4 text-white font-semibold">Seats: <span className="text-green-400">{booking.seats.join(', ')}</span></p>
                            <p className="mt-2 text-white font-bold">Total: <span className="text-green-400">₹{booking.totalAmount}</span></p>
                            <p className="text-gray-500 text-xs mt-2">Booking ID: {booking.id}</p>
                            <p className="text-gray-500 text-xs">Payment: {booking.paymentMethod} | {booking.paymentId}</p>
                        </div>

                        <div className="mt-4 md:mt-0 flex flex-col items-center p-4 bg-white rounded-lg">
                            <QrCode className="w-24 h-24 text-black" />
                            <span className="text-black font-bold mt-2 text-sm">SCAN ME</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MyBookings;

import { Link, useLocation } from 'react-router-dom';
import { CheckCircle, Ticket } from 'lucide-react';

const BookingSuccess = () => {
    const location = useLocation();
    const booking = location.state?.booking;

    return (
        <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center text-center px-4 py-8">
            <CheckCircle className="w-24 h-24 text-green-500 mb-6 animate-bounce" />
            <h1 className="text-4xl font-bold text-white mb-4">Payment Successful!</h1>
            <p className="text-gray-400 mb-8 max-w-md">Your ticket has been successfully booked.</p>

            {booking && (
                <div className="bg-gray-800 rounded-xl p-6 max-w-md w-full mb-8 border border-gray-700 shadow-2xl">
                    <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-700">
                        <Ticket className="w-6 h-6 text-red-500" />
                        <h2 className="text-xl font-bold text-white">Booking Details</h2>
                    </div>

                    <div className="space-y-3 text-left">
                        <div className="flex justify-between">
                            <span className="text-gray-400">Movie</span>
                            <span className="text-white font-semibold">{booking.movie.title}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-400">Theatre</span>
                            <span className="text-white">{booking.theatre.name}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-400">Date & Time</span>
                            <span className="text-white">{new Date(booking.showDate).toLocaleDateString()} | {booking.showTime}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-400">Seats</span>
                            <span className="text-green-400 font-mono font-bold">{booking.seats.join(', ')}</span>
                        </div>
                        <div className="flex justify-between pt-3 border-t border-gray-700">
                            <span className="text-gray-400 font-semibold">Total Amount</span>
                            <span className="text-green-400 font-bold text-xl">₹{booking.totalAmount}</span>
                        </div>
                        <div className="pt-3 border-t border-gray-700 text-xs text-gray-500 space-y-1">
                            <p>Booking ID: {booking.id}</p>
                            <p>Payment ID: {booking.paymentId}</p>
                            <p>Payment Method: {booking.paymentMethod}</p>
                        </div>
                    </div>
                </div>
            )}

            <div className="flex gap-4">
                <Link to="/my-bookings" className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition font-bold">
                    View My Bookings
                </Link>
                <Link to="/" className="bg-gray-700 text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition font-bold">
                    Book More Tickets
                </Link>
            </div>
        </div>
    );
};

export default BookingSuccess;

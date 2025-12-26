import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const BookingPage = () => {
    const { showId } = useParams();
    const navigate = useNavigate();
    const [show, setShow] = useState(null);
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [isProcessing, setIsProcessing] = useState(false);

    // New States for Payment Flow
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('Card'); // Card, UPI, Wallet

    useEffect(() => {
        axios.get(`http://localhost:5000/api/shows/${showId}`)
            .then(res => {
                const showData = res.data;

                // Merge with localStorage booked seats
                const bookedShows = JSON.parse(localStorage.getItem('bookedShows') || '{}');
                const localBookedSeats = bookedShows[showId] || [];

                // Combine API booked seats with local booked seats
                const allBookedSeats = [...new Set([...showData.bookedSeats, ...localBookedSeats])];

                setShow({
                    ...showData,
                    bookedSeats: allBookedSeats
                });
            })
            .catch(err => console.error(err));
    }, [showId]);

    const handleSeatClick = (seatId) => {
        if (show.bookedSeats.includes(seatId)) return;
        if (selectedSeats.includes(seatId)) {
            setSelectedSeats(selectedSeats.filter(id => id !== seatId));
        } else {
            setSelectedSeats([...selectedSeats, seatId]);
        }
    };

    const handleProceedToPay = () => {
        const user = JSON.parse(localStorage.getItem('user'));
        const token = localStorage.getItem('token');

        if (!user || !token) {
            alert('Please login to book tickets');
            navigate('/login');
            return;
        }
        setShowPaymentModal(true);
    };

    const handleConfirmBooking = () => {
        if (!paymentMethod) return alert('Please select a payment method');

        setIsProcessing(true);
        const totalAmount = selectedSeats.length * show.price;

        // Simulate payment processing
        setTimeout(() => {
            // Create booking object
            const booking = {
                id: `BK-${Date.now()}`,
                movie: {
                    title: show.movie.title,
                    genre: show.movie.genre,
                    poster: show.movie.poster
                },
                theatre: {
                    name: show.theatre.name,
                    location: show.theatre.location
                },
                showTime: show.time,
                showDate: show.date,
                seats: selectedSeats,
                totalAmount,
                paymentMethod,
                paymentId: `PAY-${Date.now()}`,
                bookingDate: new Date().toISOString(),
                status: 'Confirmed'
            };

            // Get existing bookings from localStorage
            const existingBookings = JSON.parse(localStorage.getItem('myBookings') || '[]');

            // Add new booking
            existingBookings.push(booking);

            // Save to localStorage
            localStorage.setItem('myBookings', JSON.stringify(existingBookings));

            // Update show's booked seats in localStorage
            const bookedShows = JSON.parse(localStorage.getItem('bookedShows') || '{}');
            if (!bookedShows[showId]) {
                bookedShows[showId] = [];
            }
            bookedShows[showId] = [...bookedShows[showId], ...selectedSeats];
            localStorage.setItem('bookedShows', JSON.stringify(bookedShows));

            setIsProcessing(false);
            setShowPaymentModal(false);

            // Navigate to success page
            navigate('/booking-success', { state: { booking } });
        }, 1500); // 1.5 second delay to simulate processing
    };

    if (!show) return <div className="text-white text-center mt-10">Loading...</div>;

    const totalAmount = selectedSeats.length * show.price;

    return (
        <div className="min-h-screen bg-gray-950 text-white p-4 pb-24">
            <h2 className="text-2xl font-bold text-center mb-2">{show.movie.title}</h2>
            <p className="text-gray-400 text-center mb-8">{show.theatre.name} | {show.time}</p>

            {/* Screen */}
            <div className="w-full max-w-3xl mx-auto mb-10">
                <div className="h-2 bg-white rounded-full mb-2 shadow-[0_0_20px_rgba(255,255,255,0.5)]"></div>
                <p className="text-center text-gray-500 text-xs uppercase tracking-widest">Screen This Way</p>
            </div>

            {/* Seat Grid */}
            <div className="grid grid-cols-10 gap-2 max-w-3xl mx-auto mb-6">
                {Array.from({ length: show.totalSeats }).map((_, i) => {
                    const seatId = `${String.fromCharCode(65 + Math.floor(i / 10))}${i % 10 + 1}`;
                    const isBooked = show.bookedSeats.includes(seatId);
                    const isSelected = selectedSeats.includes(seatId);

                    return (
                        <button
                            key={seatId}
                            disabled={isBooked}
                            onClick={() => handleSeatClick(seatId)}
                            title={seatId}
                            className={`
                                h-8 w-8 rounded text-xs font-bold transition duration-200
                                ${isBooked ? 'bg-gray-700 cursor-not-allowed text-gray-500' :
                                    isSelected ? 'bg-green-500 text-white scale-110 shadow-lg' :
                                        'bg-gray-800 hover:bg-white hover:text-black'}
                            `}
                        >
                            {seatId}
                        </button>
                    );
                })}
            </div>

            {/* Legend */}
            <div className="flex justify-center gap-6 mb-10 text-sm text-gray-400">
                <div className="flex items-center gap-2"><div className="w-4 h-4 bg-gray-800 rounded border border-gray-600"></div> Available</div>
                <div className="flex items-center gap-2"><div className="w-4 h-4 bg-green-500 rounded"></div> Selected</div>
                <div className="flex items-center gap-2"><div className="w-4 h-4 bg-gray-700 rounded"></div> Booked</div>
            </div>

            {/* Footer / Checkout */}
            {selectedSeats.length > 0 && (
                <div className="fixed bottom-0 left-0 w-full bg-gray-900 border-t border-gray-800 p-4 flex justify-between items-center z-40 animate-slide-up">
                    <div className="container mx-auto flex justify-between items-center max-w-4xl">
                        <div>
                            <p className="text-gray-400 text-sm">Selected Seats: <span className="text-white font-mono">{selectedSeats.join(', ')}</span></p>
                            <p className="text-xl font-bold">Total: ₹{totalAmount}</p>
                        </div>
                        <button
                            onClick={handleProceedToPay}
                            className="bg-red-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-red-700 transition"
                        >
                            Proceed to Pay
                        </button>
                    </div>
                </div>
            )}

            {/* Payment Modal */}
            {showPaymentModal && (
                <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
                    <div className="bg-gray-900 w-full max-w-md rounded-xl shadow-2xl overflow-hidden border border-gray-800 animate-fade-in">
                        <div className="bg-gray-800 p-4 border-b border-gray-700 flex justify-between items-center">
                            <h3 className="text-xl font-bold">Payment Details</h3>
                            <button onClick={() => setShowPaymentModal(false)} className="text-gray-400 hover:text-white text-xl">&times;</button>
                        </div>

                        <div className="p-6 space-y-6">
                            {/* Summary */}
                            <div className="bg-gray-950 p-4 rounded-lg space-y-2 text-sm border border-gray-800">
                                <div className="flex justify-between"><span className="text-gray-400">Movie</span> <span className="font-semibold text-white">{show.movie.title}</span></div>
                                <div className="flex justify-between"><span className="text-gray-400">Theatre</span> <span className="text-white">{show.theatre.name}</span></div>
                                <div className="flex justify-between"><span className="text-gray-400">Seats</span> <span className="text-white font-mono">{selectedSeats.join(', ')}</span></div>
                                <div className="border-t border-gray-800 pt-2 flex justify-between font-bold text-lg text-green-400 mt-2">
                                    <span>Total Amount</span>
                                    <span>₹{totalAmount}</span>
                                </div>
                            </div>

                            {/* Payment Methods */}
                            <div>
                                <h4 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">Select Payment Method</h4>
                                <div className="grid grid-cols-3 gap-2">
                                    {['Card', 'UPI', 'Wallet'].map(method => (
                                        <button
                                            key={method}
                                            onClick={() => setPaymentMethod(method)}
                                            className={`py-3 rounded border font-medium transition active:scale-95 ${paymentMethod === method ? 'border-red-500 bg-red-600/10 text-red-500' : 'border-gray-700 hover:border-gray-500 text-gray-300'}`}
                                        >
                                            {method}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Dynamic Payment Form */}
                            <div className="bg-gray-800 p-4 rounded border border-gray-700">
                                {paymentMethod === 'Card' && (
                                    <div className="space-y-3">
                                        <div>
                                            <label className="block text-xs text-gray-400 mb-1">Card Number</label>
                                            <input
                                                type="text"
                                                placeholder="1234 5678 9012 3456"
                                                maxLength="19"
                                                className="w-full bg-gray-900 text-white p-2 rounded border border-gray-600 focus:border-red-500 focus:outline-none text-sm"
                                            />
                                        </div>
                                        <div className="grid grid-cols-2 gap-3">
                                            <div>
                                                <label className="block text-xs text-gray-400 mb-1">Expiry Date</label>
                                                <input
                                                    type="text"
                                                    placeholder="MM/YY"
                                                    maxLength="5"
                                                    className="w-full bg-gray-900 text-white p-2 rounded border border-gray-600 focus:border-red-500 focus:outline-none text-sm"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-xs text-gray-400 mb-1">CVV</label>
                                                <input
                                                    type="text"
                                                    placeholder="123"
                                                    maxLength="3"
                                                    className="w-full bg-gray-900 text-white p-2 rounded border border-gray-600 focus:border-red-500 focus:outline-none text-sm"
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-xs text-gray-400 mb-1">Cardholder Name</label>
                                            <input
                                                type="text"
                                                placeholder="John Doe"
                                                className="w-full bg-gray-900 text-white p-2 rounded border border-gray-600 focus:border-red-500 focus:outline-none text-sm"
                                            />
                                        </div>
                                    </div>
                                )}
                                {paymentMethod === 'UPI' && (
                                    <div className="text-center py-8 space-y-3">
                                        <div className="text-4xl">📱</div>
                                        <p className="text-sm text-gray-400">Scan QR Code with UPI App</p>
                                        <div className="w-32 h-32 bg-white mx-auto rounded flex items-center justify-center">
                                            <span className="text-xs text-gray-500">Mock QR</span>
                                        </div>
                                    </div>
                                )}
                                {paymentMethod === 'Wallet' && (
                                    <div className="text-center py-8 space-y-3">
                                        <div className="text-4xl">👛</div>
                                        <p className="text-sm text-gray-300 font-semibold">Available Balance</p>
                                        <p className="text-2xl text-green-400 font-bold">₹5,000</p>
                                        <p className="text-xs text-gray-500">Sufficient balance available</p>
                                    </div>
                                )}
                            </div>

                            <button
                                onClick={handleConfirmBooking}
                                disabled={isProcessing}
                                className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-lg font-bold text-lg shadow-lg flex justify-center items-center gap-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isProcessing ? (
                                    <>Processing...</>
                                ) : (
                                    <>Pay ₹{totalAmount}</>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BookingPage;

import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Calendar, TrendingDown, Sparkles, Users } from 'lucide-react';

const MovieDetails = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [shows, setShows] = useState([]);
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

    useEffect(() => {
        // Fetch Movie
        axios.get(`http://localhost:5000/api/movies/${id}`)
            .then(res => setMovie(res.data))
            .catch(err => console.error(err));

        // Fetch Shows
        axios.get(`http://localhost:5000/api/shows/movie/${id}?date=${selectedDate}`)
            .then(res => setShows(res.data))
            .catch(err => console.error(err));
    }, [id, selectedDate]);

    if (!movie) return <div className="text-white text-center mt-10">Loading...</div>;

    // Calculate price range
    const prices = shows.map(show => show.discount > 0 ? show.price * (1 - show.discount / 100) : show.price);
    const minPrice = prices.length > 0 ? Math.min(...prices) : 0;
    const maxPrice = prices.length > 0 ? Math.max(...prices) : 0;

    // Group shows by theatre and sort by minimum price
    const theatreGroups = Object.values(shows.reduce((acc, show) => {
        if (!acc[show.theatre._id]) {
            acc[show.theatre._id] = {
                ...show.theatre,
                shows: [],
                minPrice: Infinity
            };
        }
        acc[show.theatre._id].shows.push(show);

        // Calculate minimum price for this theatre
        const showPrice = show.discount > 0 ? show.price * (1 - show.discount / 100) : show.price;
        if (showPrice < acc[show.theatre._id].minPrice) {
            acc[show.theatre._id].minPrice = showPrice;
        }

        return acc;
    }, {})).sort((a, b) => a.minPrice - b.minPrice);

    // Find the cheapest theatre
    const cheapestTheatre = theatreGroups.length > 0 ? theatreGroups[0] : null;

    // Helper function to get seat availability status
    const getSeatAvailability = (show) => {
        const bookedCount = show.bookedSeats?.length || 0;
        const availablePercent = ((show.totalSeats - bookedCount) / show.totalSeats) * 100;

        if (availablePercent > 50) return { status: 'Available', color: 'text-green-400', icon: '🟢' };
        if (availablePercent > 20) return { status: 'Fast Filling', color: 'text-yellow-400', icon: '🟡' };
        return { status: 'Almost Full', color: 'text-red-400', icon: '🔴' };
    };

    // Helper function to get price color
    const getPriceColor = (price) => {
        if (price <= 300) return 'text-green-400';
        if (price <= 400) return 'text-yellow-400';
        if (price <= 500) return 'text-orange-400';
        return 'text-red-400';
    };

    return (
        <div className="min-h-screen bg-gray-950 pb-10">
            {/* Hero Section */}
            <div className="relative h-96 w-full">
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 to-transparent z-10"></div>
                <img src={movie.posterUrl} alt={movie.title} className="w-full h-full object-cover opacity-50" />
                <div className="absolute bottom-0 left-0 p-8 z-20 w-full container mx-auto">
                    <h1 className="text-4xl font-bold text-white mb-2">{movie.title}</h1>
                    <div className="flex flex-wrap gap-4 text-gray-300 text-sm mb-4">
                        <span className="bg-gray-800 px-2 py-1 rounded">{movie.language}</span>
                        <span className="bg-gray-800 px-2 py-1 rounded">{movie.duration} min</span>
                        <span className="bg-gray-800 px-2 py-1 rounded">{movie.genre}</span>
                        <span className="bg-yellow-500 text-black font-bold px-2 py-1 rounded flex items-center gap-1">
                            ⭐ {movie.rating} ({movie.votes} votes)
                        </span>
                        {minPrice > 0 && (
                            <span className="bg-gradient-to-r from-green-600 to-green-500 text-white font-bold px-3 py-1 rounded flex items-center gap-1 animate-pulse">
                                <TrendingDown className="w-4 h-4" />
                                From ₹{Math.round(minPrice)} - ₹{Math.round(maxPrice)}
                            </span>
                        )}
                    </div>
                    <p className="text-gray-300 max-w-2xl">{movie.description}</p>
                </div>
            </div>

            {/* Shows Section */}
            <div className="container mx-auto px-4 mt-8">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                    <Calendar className="text-red-500" /> Showtimes
                </h2>

                {/* Date Selector */}
                <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
                    {[0, 1, 2].map(days => {
                        const date = new Date();
                        date.setDate(date.getDate() + days);
                        const dateStr = date.toISOString().split('T')[0];
                        return (
                            <button
                                key={dateStr}
                                onClick={() => setSelectedDate(dateStr)}
                                className={`px-6 py-3 rounded-lg flex flex-col items-center min-w-[100px] transition transform hover:scale-105 ${selectedDate === dateStr ? 'bg-red-600 text-white shadow-lg shadow-red-600/50' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
                            >
                                <span className="text-sm">{date.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                                <span className="text-xl font-bold">{date.getDate()}</span>
                            </button>
                        )
                    })}
                </div>

                <div className="space-y-6">
                    {shows.length === 0 && <p className="text-gray-500">No shows available for this date.</p>}

                    {/* Display theatres sorted by price */}
                    {theatreGroups.map(theatre => {
                        const isCheapest = cheapestTheatre && theatre._id === cheapestTheatre._id;

                        return (
                            <div
                                key={theatre._id}
                                className={`bg-gray-800 p-6 rounded-xl transition hover:bg-gray-750 border-2 ${isCheapest ? 'border-green-500 shadow-lg shadow-green-500/20' : 'border-transparent'}`}
                            >
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 border-b border-gray-700 pb-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-1">
                                            <h3 className="text-xl font-bold text-white">{theatre.name}</h3>
                                            {isCheapest && (
                                                <span className="bg-gradient-to-r from-green-600 to-green-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 animate-pulse shadow-lg">
                                                    <Sparkles className="w-3 h-3" />
                                                    BEST PRICE
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-gray-400 text-sm">{theatre.location}</p>
                                        {theatre.amenities && (
                                            <div className="flex flex-wrap gap-2 mt-2">
                                                {theatre.amenities.slice(0, 3).map(amenity => (
                                                    <span key={amenity} className="text-xs bg-gray-700 text-gray-300 px-2 py-0.5 rounded">
                                                        {amenity === 'IMAX' && '🎬'}
                                                        {amenity === 'Dolby Atmos' && '🔊'}
                                                        {amenity === 'Recliner Seats' && '🛋️'}
                                                        {amenity}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                    <div className="text-right mt-2 md:mt-0">
                                        <div className="text-sm text-green-400 font-semibold">
                                            {theatre.shows.length} shows available
                                        </div>
                                        <div className="text-xs text-gray-500">
                                            Starting from ₹{Math.round(theatre.minPrice)}
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                    {theatre.shows.map(show => {
                                        const availability = getSeatAvailability(show);
                                        const finalPrice = show.discount > 0 ? show.price * (1 - show.discount / 100) : show.price;
                                        const savings = show.discount > 0 ? show.price - finalPrice : 0;

                                        return (
                                            <Link
                                                key={show._id}
                                                to={`/book/${show._id}`}
                                                className="group relative border-2 border-gray-600 rounded-xl p-4 hover:border-red-500 hover:bg-gray-700 transition transform hover:scale-105 hover:shadow-xl"
                                            >
                                                {/* Discount Badge */}
                                                {show.discount > 0 && (
                                                    <span className="absolute -top-3 -right-2 bg-gradient-to-r from-red-600 to-red-500 text-white text-xs font-bold px-2 py-1 rounded-full animate-pulse shadow-lg">
                                                        {show.discount}% OFF
                                                    </span>
                                                )}

                                                {/* Time */}
                                                <div className="text-green-400 font-bold text-lg mb-2">{show.time}</div>

                                                {/* Price */}
                                                <div className="mb-2">
                                                    {show.discount > 0 ? (
                                                        <div>
                                                            <div className="text-gray-500 text-xs line-through">₹{show.price}</div>
                                                            <div className={`${getPriceColor(finalPrice)} font-bold text-xl`}>
                                                                ₹{Math.round(finalPrice)}
                                                            </div>
                                                            <div className="text-green-400 text-xs font-semibold">
                                                                Save ₹{Math.round(savings)}
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <div className={`${getPriceColor(finalPrice)} font-bold text-xl`}>
                                                            ₹{show.price}
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Availability */}
                                                <div className={`text-xs ${availability.color} flex items-center gap-1 font-semibold`}>
                                                    <Users className="w-3 h-3" />
                                                    {availability.status}
                                                </div>
                                            </Link>
                                        );
                                    })}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default MovieDetails;

import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Home = () => {
    const [movies, setMovies] = useState([]);
    const [selectedGenre, setSelectedGenre] = useState('All');
    const [topMovies, setTopMovies] = useState([]);
    const [upcomingMovies, setUpcomingMovies] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:5000/api/movies')
            .then(res => {
                const allMovies = res.data;
                setMovies(allMovies.filter(m => !m.isUpcoming)); // Now Showing
                setUpcomingMovies(allMovies.filter(m => m.isUpcoming)); // Upcoming

                // Top 10 Logic (Sort by rating)
                const sorted = [...allMovies].filter(m => !m.isUpcoming).sort((a, b) => b.rating - a.rating).slice(0, 10);
                setTopMovies(sorted);
            })
            .catch(err => console.error(err));
    }, []);

    const genres = ['All', 'Action', 'Sci-Fi', 'Animation', 'Crime', 'Thriller'];
    const filteredMovies = selectedGenre === 'All' ? movies : movies.filter(m => m.genre === selectedGenre);

    return (
        <div className="container mx-auto px-4 py-8 space-y-12">

            {/* Top 10 Section */}
            <section>
                <h2 className="text-2xl font-bold text-white mb-4 border-l-4 border-red-600 pl-3">Top 10 Movies</h2>
                <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                    {topMovies.map((movie, index) => (
                        <Link key={movie._id} to={`/movie/${movie._id}`} className="min-w-[160px] relative group">
                            <span className="absolute -left-2 -top-2 text-6xl font-black text-gray-800 z-0 stroke-white drop-shadow-lg">{index + 1}</span>
                            <img src={movie.posterUrl} alt={movie.title} className="w-full h-64 object-cover rounded-lg shadow-lg relative z-10 transition transform group-hover:scale-105" />
                            <p className="mt-2 text-white text-sm font-semibold truncate text-center z-10 relative">{movie.title}</p>
                            <div className="absolute top-2 right-2 bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded z-20 flex items-center">
                                ⭐ {movie.rating}
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Now Showing with Categories */}
            <section>
                <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                    <h2 className="text-2xl font-bold text-white border-l-4 border-red-600 pl-3">Now Showing</h2>
                    <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto">
                        {genres.map(genre => (
                            <button
                                key={genre}
                                onClick={() => setSelectedGenre(genre)}
                                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition ${selectedGenre === genre ? 'bg-red-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
                            >
                                {genre}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                    {filteredMovies.map(movie => (
                        <Link key={movie._id} to={`/movie/${movie._id}`} className="bg-gray-800 rounded-lg overflow-hidden hover:scale-105 transition transform shadow-lg group">
                            <div className="relative">
                                <img src={movie.posterUrl} alt={movie.title} className="w-full h-80 object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-4">
                                    <button className="bg-red-600 text-white py-2 rounded font-bold w-full">Book Ticket</button>
                                </div>
                            </div>
                            <div className="p-3">
                                <h3 className="text-lg font-bold text-white truncate">{movie.title}</h3>
                                <div className="flex justify-between items-center text-xs text-gray-400 mt-1">
                                    <span>{movie.genre}</span>
                                    <span className="flex items-center gap-1 text-yellow-500">⭐ {movie.rating} ({movie.votes})</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Upcoming Section */}
            <section>
                <h2 className="text-2xl font-bold text-white mb-6 border-l-4 border-red-600 pl-3">Coming Soon</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                    {upcomingMovies.map(movie => (
                        <div key={movie._id} className="relative group grayscale hover:grayscale-0 transition duration-500">
                            <img src={movie.posterUrl} alt={movie.title} className="w-full h-80 object-cover rounded-lg" />
                            <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                                <span className="bg-white text-black font-bold px-4 py-2 rounded-full text-sm uppercase">Pre-Book Soon</span>
                            </div>
                            <p className="mt-2 text-gray-300 text-center text-sm font-medium">{movie.title}</p>
                        </div>
                    ))}
                </div>
            </section>

        </div>
    );
};

export default Home;

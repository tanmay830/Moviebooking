require('dotenv').config();
const mongoose = require('mongoose');
const Movie = require('./models/Movie');
const Theatre = require('./models/Theatre');
const Show = require('./models/Show');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/movie_booking', {
}).then(() => console.log('MongoDB connected for seeding'));

const seedData = async () => {
    try {
        await Movie.deleteMany({});
        await Theatre.deleteMany({});
        await Show.deleteMany({});
        await User.deleteMany({});

        // Create Users
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('password123', salt);

        await User.create({
            name: 'Admin User',
            email: 'admin@example.com',
            password: hashedPassword,
            role: 'admin'
        });

        await User.create({
            name: 'John Doe',
            email: 'user@example.com',
            password: hashedPassword,
            role: 'user'
        });
        console.log('Users created');

        // Movies Data - Only verified working posters
        const moviesData = [
            // Now Showing - Top rated movies with verified posters
            { title: "The Godfather", description: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.", duration: 175, genre: "Crime, Drama", language: "English", releaseDate: new Date("1972-03-14"), rating: 9.2, votes: "30K", isUpcoming: false, posterUrl: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg" },
            { title: "The Dark Knight", description: "When the menace known as the Joker emerges from his mysterious past, he wreaks havoc and chaos on the people of Gotham.", duration: 152, genre: "Action, Crime", language: "English", releaseDate: new Date("2008-07-18"), rating: 9.0, votes: "42K", isUpcoming: false, posterUrl: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg" },
            { title: "Inception", description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea.", duration: 148, genre: "Sci-Fi, Thriller", language: "English", releaseDate: new Date("2010-07-16"), rating: 8.8, votes: "35K", isUpcoming: false, posterUrl: "https://image.tmdb.org/t/p/w500/ljsZTbVsrQSqZgWeep2B1QiDKuh.jpg" },
            { title: "Pulp Fiction", description: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.", duration: 154, genre: "Crime, Drama", language: "English", releaseDate: new Date("1994-10-14"), rating: 8.9, votes: "29K", isUpcoming: false, posterUrl: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg" },
            { title: "Interstellar", description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.", duration: 169, genre: "Sci-Fi, Drama", language: "English", releaseDate: new Date("2014-11-07"), rating: 8.6, votes: "28K", isUpcoming: false, posterUrl: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg" },
            { title: "Oppenheimer", description: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.", duration: 180, genre: "Biography, Drama", language: "English", releaseDate: new Date("2023-07-21"), rating: 8.5, votes: "22K", isUpcoming: false, posterUrl: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg" },
            { title: "Parasite", description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.", duration: 132, genre: "Thriller, Drama", language: "Korean", releaseDate: new Date("2019-05-30"), rating: 8.5, votes: "15K", isUpcoming: false, posterUrl: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg" },
            { title: "Avengers: Endgame", description: "After the devastating events of Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more.", duration: 181, genre: "Action, Adventure", language: "English", releaseDate: new Date("2019-04-26"), rating: 8.4, votes: "50K", isUpcoming: false, posterUrl: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg" },
            { title: "Spider-Man: No Way Home", description: "With Spider-Man's identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds start to appear.", duration: 148, genre: "Action, Adventure", language: "English", releaseDate: new Date("2021-12-17"), rating: 8.2, votes: "45K", isUpcoming: false, posterUrl: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg" },
            { title: "The Shawshank Redemption", description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.", duration: 142, genre: "Drama", language: "English", releaseDate: new Date("1994-09-23"), rating: 9.3, votes: "38K", isUpcoming: false, posterUrl: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg" },
        ];

        const movies = await Movie.insertMany(moviesData);
        console.log('Movies created');

        // Theatres with amenities
        const theatres = await Theatre.insertMany([
            {
                name: "PVR Cinemas",
                location: "Grand Mall, Downtown",
                screens: [{ name: "IMAX", seats: 150 }, { name: "Gold", seats: 50 }],
                amenities: ["IMAX", "Dolby Atmos", "Recliner Seats", "Food Court"]
            },
            {
                name: "INOX",
                location: "City Square Mall",
                screens: [{ name: "Audi 1", seats: 120 }, { name: "Audi 2", seats: 120 }],
                amenities: ["Dolby Atmos", "Recliner Seats", "Premium Lounge"]
            },
            {
                name: "Cinepolis",
                location: "Forum Mall, Westside",
                screens: [{ name: "Screen 1", seats: 200 }],
                amenities: ["Standard", "Food Court", "Parking"]
            }
        ]);
        console.log('Theatres created');

        // Create Shows with varied pricing
        const nowShowingMovies = movies.filter(m => !m.isUpcoming);
        const shows = [];
        const today = new Date();
        const dates = [0, 1, 2].map(d => {
            const date = new Date(today);
            date.setDate(date.getDate() + d);
            return date.toISOString().split('T')[0];
        });

        // Pricing strategy: PVR (Premium), INOX (Moderate), Cinepolis (Budget)
        const theatrePricing = {
            "PVR Cinemas": { morning: 350, evening: 550 },
            "INOX": { morning: 250, evening: 400 },
            "Cinepolis": { morning: 200, evening: 300 }
        };

        nowShowingMovies.forEach(movie => {
            theatres.forEach(theatre => {
                dates.forEach(date => {
                    const pricing = theatrePricing[theatre.name];

                    // Morning show
                    const morningDiscount = Math.random() > 0.8 ? 15 : 0;
                    shows.push({
                        movie: movie._id,
                        theatre: theatre._id,
                        date: date,
                        time: "10:00 AM",
                        totalSeats: 150,
                        bookedSeats: Array.from({ length: Math.floor(Math.random() * 50) }, (_, i) => `A${i + 1}`),
                        price: pricing.morning,
                        discount: morningDiscount
                    });

                    // Afternoon show
                    shows.push({
                        movie: movie._id,
                        theatre: theatre._id,
                        date: date,
                        time: "02:30 PM",
                        totalSeats: 150,
                        bookedSeats: Array.from({ length: Math.floor(Math.random() * 70) }, (_, i) => `B${i + 1}`),
                        price: pricing.morning + 50,
                        discount: 0
                    });

                    // Evening show with possible discount
                    const eveningDiscount = Math.random() > 0.7 ? (Math.random() > 0.5 ? 20 : 10) : 0;
                    shows.push({
                        movie: movie._id,
                        theatre: theatre._id,
                        date: date,
                        time: "07:00 PM",
                        totalSeats: 150,
                        bookedSeats: Array.from({ length: Math.floor(Math.random() * 100) }, (_, i) => `C${i + 1}`),
                        price: pricing.evening,
                        discount: eveningDiscount
                    });
                });
            });
        });

        await Show.insertMany(shows);
        console.log(`Created ${shows.length} shows`);

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedData();

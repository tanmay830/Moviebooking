const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    duration: {
        type: Number, // in minutes
        required: true
    },
    genre: {
        type: String,
        required: true
    },
    language: {
        type: String,
        required: true
    },
    releaseDate: {
        type: Date,
        required: true
    },
    posterUrl: {
        type: String,
        required: true
    },
    rating: {
        type: Number,
        default: 0
    },
    votes: {
        type: String, // e.g., "20K"
        default: "0"
    },
    isUpcoming: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

module.exports = mongoose.model('Movie', movieSchema);

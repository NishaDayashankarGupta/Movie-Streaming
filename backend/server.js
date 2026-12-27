

const express = require('express')
const cors = require('cors')

require('dotenv').config()
// import offers from './offer.js'
const offers = require('./offer.js')
const whoWeAre = require('./whoweare.js')
const team = require('./team.js')

const app = express()

app.use(cors())
app.use('/images', express.static('public/images'))



// offer
app.get('/api/offers', (req, res) => {
    res.json(offers)
})

// who we are
app.get('/api/whoweare', (req, res) => {
    res.json(whoWeAre)
})

// team

app.use('/api/team', (req, res) => {
    res.json(team)
})

// TMDB Movies API
app.get('/api/movies', async (req, res) => {
    try {
        const response = await fetch(
            `https://api.themoviedb.org/3/movie/top_rated?api_key=${process.env.TMDB_API_KEY}`
        );

        const data = await response.json();

        res.json(data);
    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: 'Failed to fetch movies'
        });
    }
});

// TMDB Movie Details API
app.get('/api/movies/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const response = await fetch(
            `https://api.themoviedb.org/3/movie/${id}?api_key=${process.env.TMDB_API_KEY}&append_to_response=videos,credits`
        );

        const data = await response.json();

        res.status(response.status).json(data);

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: 'Failed to fetch movie details'
        });
    }
});

// TMDB Genre Movies API
app.get('/api/genre/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { page = 1 } = req.query;

        const response = await fetch(
            `https://api.themoviedb.org/3/discover/movie?api_key=${process.env.TMDB_API_KEY}&with_genres=${id}&page=${page}`
        );

        const data = await response.json();

        res.status(response.status).json(data);

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: 'Failed to fetch genre movies'
        });
    }
});


// TMDB Hero Slider API
app.get('/api/hero', async (req, res) => {
    try {
        const { endpoint } = req.query;
        
        const allowedEndpoints = [
            '/movie/popular',
            '/movie/top_rated',
            '/movie/now_playing',
            '/movie/upcoming'
        ];

        if (!allowedEndpoints.includes(endpoint)) {
            return res.status(400).json({
                message: 'Invalid endpoint'
            });
        }

        const response = await fetch(
            `https://api.themoviedb.org/3${endpoint}?api_key=${process.env.TMDB_API_KEY}`
        );

        const data = await response.json();

        res.status(response.status).json(data);

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: 'Failed to fetch hero movies'
        });
    }
});


app.listen('8000', () =>
    console.log('server running on 8000')
)
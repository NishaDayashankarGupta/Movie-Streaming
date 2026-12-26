import React, { useState, useEffect } from 'react'
import { FaPlus } from "react-icons/fa";
import { FaFilm } from "react-icons/fa";
import './FeaturedPoster.css'

const KEY = import.meta.env.VITE_API_KEY_TMDB;
const IMG = "https://image.tmdb.org/t/p/original";

const FeaturedPoster = ({ endpoint }) => {

    const [movie, setmovie] = useState(null);

    useEffect(() => {

        const fetchPoster = async () => {
            try {
                //  Get the list of movies

                const response = await fetch(`https://api.themoviedb.org/3${endpoint}?api_key=${KEY}`)
                const data = await response.json();
                // console.log(data);
                // setmovie(data.results)

                const moviesWithImage = data.results.filter((item) => item.backdrop_path);

                //  Put the newest release first
                const sortedMovies = moviesWithImage.sort(
                    (a, b) => new Date(b.release_date) - new Date(a.release_date)
                );

                //  Take the first (newest) movie
                const latest = sortedMovies[0];

                //  Get full details of that one movie (genre names + runtime)
                const detailResponse = await fetch(`https://api.themoviedb.org/3/movie/${latest.id}?api_key=${KEY}`)
                const detailData = await detailResponse.json();

                setmovie(detailData)

            } catch (error) {
                console.log(error);

            }
        }
        fetchPoster();
    }, [endpoint])

    if (!movie) return null;

    const hours = Math.floor(movie.runtime / 60)
    const minutes = movie.runtime % 60;

    return (
        <section
            className="featured"
            style={{ backgroundImage: `url(${IMG}${movie.backdrop_path})` }}
        >
            <div className="featured-overlay"></div>

            <div className="container">
                <div className="featured-content">
                    <h1 className="featured-title">{movie.title}</h1>

                    <div className="featured-genres">
                        {movie.genres.slice(0, 3).map((genre) => (
                            <span key={genre.id}>{genre.name}</span>
                        ))}
                    </div>

                    <div className="featured-meta">
                        <span>{movie.release_date?.slice(0, 4)}</span>
                        {movie.runtime > 0 && (
                            <span>
                                {hours}h {minutes}min
                            </span>
                        )}
                    </div>

                    <p className="featured-desc">{movie.overview}</p>

                    <div className="featured-buttons">
                        <a href="#" className="btn btn-play">
                            <FaPlus /> Watchlist
                        </a>
                        <a href="#" className="btn btn-trailer">
                            <FaFilm /> Watch Trailer
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default FeaturedPoster
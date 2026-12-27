import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import Navbar from '../../components/Navbar/Navbar'
import './MovieDetails.css'

import { useDispatch, useSelector } from 'react-redux';
import { addMovie, removeMovie } from '../../redux/watchlistSlice';

// const KEY = import.meta.env.VITE_API_KEY_TMDB
const IMG = "https://image.tmdb.org/t/p/original"
const POSTER = "https://image.tmdb.org/t/p/w500"

const MovieDetails = () => {

    const dispatch = useDispatch()

    const watchlist = useSelector((state) => state.watchlist)
    console.log("Wishlist", watchlist);


    const { id } = useParams()
    const [movie, setMovie] = useState(null)
    const [loading, setLoading] = useState(true)


    const isAdded = watchlist.some((item) => {
        return item.id === movie?.id
    })


    useEffect(() => {
        // window.scrollTo(0, 0)

        const fetchMovie = async () => {
            try {
                // const response = await fetch(
                //     `https://api.themoviedb.org/3/movie/${id}?api_key=${KEY}&append_to_response=videos,credits`
                // )

                const response = await fetch(
                    `https://movie-streaming-awom.vercel.app/api/movies/${id}`
                )
                const data = await response.json()
                console.log(data)
                setMovie(data)

            } catch (error) {
                console.log(error)
            } finally {
                setLoading(false)
            }
        }
        fetchMovie()

    }, [id])

    if (loading) return <>
        <Navbar />
        <p className="details-msg">Loading...</p>
    </>

    if (!movie || movie.success === false)
        return <>
            <Navbar />
            <p className="details-msg">Movie not found</p>
        </>

    const trailer = movie.videos?.results.find(
        (v) => v.type === "Trailer" && v.site === "YouTube"
    )

    return (
        <>
            <Navbar />

            <section
                className="movie-details"
                style={{ backgroundImage: `url(${IMG}${movie.backdrop_path})` }}
            >
                <div className="container">
                    <div className="details-wrap">

                        <div className="details-poster">
                            <img src={`${POSTER}${movie.poster_path}`} alt={movie.title} />
                        </div>

                        <div className="details-info">
                            <h1>{movie.title}</h1>

                            <p className="details-meta">
                                {movie.release_date?.slice(0, 4)} · {movie.runtime} min
                            </p>

                            <div className="details-genres">
                                {movie.genres.map((g) => (
                                    <span key={g.id}>{g.name}</span>
                                ))}
                            </div>

                            <div className="details-btn">
                                <button className='btn-watch'>Watch Now</button>

                                <button className={`btn-watch ${isAdded ? "btn-added" : "btn-add"}`}
                                    onClick={() => {
                                        if (isAdded) {
                                            dispatch(removeMovie(movie.id))
                                        } else {
                                            dispatch(addMovie(movie))
                                        }
                                    }}>
                                    {isAdded ? "Remove from Wishlist" : "Add to Wishlist"}
                                </button>
                                <Link to="/wishlist">Go to Wishlist</Link>

                            </div>

                            <p className="details-rating">⭐ {movie.vote_average.toFixed(1)}</p>
                            <p className="details-overview">{movie.overview}</p>

                            <h3>Cast</h3>
                            <p className="details-cast">
                                {movie.credits.cast.slice(0, 6).map((a) => a.name).join(", ")}
                            </p>
                        </div>
                    </div>

                    {trailer && (
                        <div className="details-trailer">
                            <h2>Trailer</h2>
                            <iframe
                                src={`https://www.youtube.com/embed/${trailer.key}`}
                                title="Trailer"
                                allowFullScreen
                            />
                        </div>
                    )}
                </div >
            </section >
        </>
    )
}

export default MovieDetails
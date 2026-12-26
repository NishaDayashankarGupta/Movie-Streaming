import React, { useState, useEffect } from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "./MovieRow.css";

import { Link } from 'react-router-dom'

const KEY = import.meta.env.VITE_API_KEY_TMDB;
const IMG = "https://image.tmdb.org/t/p/w500";

const MovieRow = ({ title, endpoint }) => {

    const [movieStore, setMovieStore] = useState([])

    useEffect(() => {

        const fetchmovies = async () => {
            try {
                const response = await fetch(`https://api.themoviedb.org/3${endpoint}?api_key=${KEY}`)
                const data = await response.json()
                console.log(data);
                setMovieStore(data.results || [])

            }
            catch (error) {
                console.log(error);
                setMovieStore([])
            }
        }

        fetchmovies();

    }, [endpoint])


    const visibleMovies = movieStore.filter((movie) =>
        movie.poster_path).slice(0, 12);

    return (
        <section className='movie-row'>
            <div className="container">
                <div className="heading">
                    <h2 className="titleheading">{title}</h2>
                </div>

                <Swiper
                    modules={[Autoplay, Navigation]}
                    loop={true}
                    autoplay={{ delay: 5000, disableOnInteraction: false }}
                    navigation={true}
                    spaceBetween={15}
                    slidesPerView={2}
                    breakpoints={{
                        640: { slidesPerView: 3 },
                        1024: { slidesPerView: 5 },
                        1280: { slidesPerView: 6 },
                    }}
                >
                    {visibleMovies.map((movie, index) => (
                        <SwiperSlide key={movie.id} className='movieSlide'>

                            <Link to={`/movie/${movie.id}`} className="movie-poster">
                                <div className="poster-img">
                                    <span className='poster-number'>{index + 1}</span>
                                    <img src={`${IMG}${movie.poster_path}`} alt={movie.title} />
                                    <div className="rating">{movie.vote_average.toFixed(1)}</div>
                                </div>

                                <div className="poster-detail">
                                    <h3 className='poster-name'>{movie.title}</h3>
                                    <div className="content">
                                        <div className="release-date">{movie.release_date}</div>
                                    </div>
                                </div>
                            </Link>

                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    )
}

export default MovieRow
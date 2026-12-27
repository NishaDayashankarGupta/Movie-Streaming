import React, { useState, useEffect } from 'react'

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination, EffectFade } from "swiper/modules";
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import "swiper/css/effect-fade";

import './HeroSlider.css'

// import avatar from '../../assets/imges/avatar.jpg'
// import itWelcome from '../../assets/imges/itWelcome.jpg'

import { CiPlay1 } from "react-icons/ci";
import { FaFilm } from "react-icons/fa6";

// const KEY = import.meta.env.VITE_API_KEY_TMDB;
const IMG = "https://image.tmdb.org/t/p/original";

const HeroSlider = ({ endpoint }) => {

    const [heroMovie, setHeroMovie] = useState([])

    useEffect(() => {

        const fetchmovie = async () => {
            try {

                // const response = await fetch(`https://api.themoviedb.org/3${endpoint}?api_key=${KEY}`)

                const response = await fetch(
                    `https://movie-streaming-awom.vercel.app/api/hero?endpoint=${encodeURIComponent(endpoint)}`
                );

                const data = await response.json();

                //if img is not available then it doesnt show
                const moviesWithImage = data.results.filter(
                    (item) => item.backdrop_path
                );

                //  Put the newest release first
                const sortedMovies = moviesWithImage.sort(
                    (a, b) => new Date(a.release_date) - new Date(b.release_date)
                );

                //  Take the 4 (newest) movie
                const latest = sortedMovies.slice(0, 4);

                //  Get full details of all movie (genre names + runtime)
                const detailData = await Promise.all(
                    latest.map(async (movie) => {

                        const detailResponse = await fetch(
                            `https://movie-streaming-awom.vercel.app/api/movies/${movie.id}`
                        );

                        return await detailResponse.json();

                    })
                );


                setHeroMovie(detailData)

            } catch (error) {
                console.log(error);

            }
        }
        fetchmovie()

    }, [endpoint])



    return (
        <section className="hero-banner">
            <Swiper
                modules={[Autoplay, Navigation, EffectFade]}
                effect="fade"
                fadeEffect={{ crossFade: true }}
                loop={heroMovie.length > 1}
                autoplay={{
                    delay: 5000,
                    disableOnInteraction: false
                }}
                navigation={true}
            >
                {heroMovie.map((movie) => {
                    return <SwiperSlide
                        key={movie.id}
                        className='slide'
                        style={{
                            backgroundImage: `url(${IMG}${movie.backdrop_path})`
                        }}
                    >
                        <div className="hero-overlay"></div>

                        <div className="container">
                            <div className="hero-content">

                                <h1 className="movie-title">{movie.title}</h1>

                                <div className="movie-meta">
                                    <span>{movie.release_date?.slice(0, 4)}</span>
                                    <span>.</span>
                                    {movie.genres?.map((genre) => (
                                        <span key={genre.id}>{genre.name}</span>
                                    ))}
                                </div>

                                <p className="movie-desc">{movie.overview} </p>

                                <div className="hero-buttons">
                                    <a href="#" className="btn btn-play">
                                        <CiPlay1 /> Watch Now
                                    </a>

                                    <a href="#" className="btn btn-trailer">
                                        <FaFilm /> Watch Trailer
                                    </a>
                                </div>
                            </div>
                        </div>

                    </SwiperSlide>
                })}

            </Swiper>
        </section>
    )
}

export default HeroSlider

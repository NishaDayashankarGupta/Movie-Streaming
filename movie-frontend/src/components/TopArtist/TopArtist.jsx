import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom';

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import './TopArtist.css'

const KEY = import.meta.env.VITE_API_KEY_TMDB;

// i got this img link from documentation images(we must need a base url to show the img)
const IMG = "https://image.tmdb.org/t/p/w300"; //small img, load fast

const TopArtist = ({ title }) => {

    const [people, setPeople] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)

    useEffect(() => {

        const fetchPeople = async () => {
            try {
                const response = await fetch(`https://api.themoviedb.org/3/person/popular?api_key=${KEY}`)
                const data = await response.json();
                // console.log("People", data);
                // setPeople(data.results  )

                const topPeople = data.results
                    .filter((person) => person.profile_path)
                    .slice(0, 10);

                setPeople(topPeople)


            } catch (error) {
                console.log(error);
                setError(error)

            }
            finally {
                setLoading(false)
            }
        }
        fetchPeople();

    }, [])

    if (loading) return <p className='status-message'>Loading...</p>
    if (error) return <p className='status-message'>Something went wrong . Please try again.</p>


    return (
        <section className='top-artist'>
            <div className="container">
                <div className="artist-container">
                    <div className="heading">
                        <h2 className="titleheading">{title}</h2>
                    </div>

                    <Swiper
                        modules={[Autoplay, Navigation]}
                        loop={true}
                        navigation={true}
                        spaceBetween={15}
                        slidesPerView={3}
                        breakpoints={{
                            640: { slidesPerView: 3 },
                            1024: { slidesPerView: 5 },
                            1280: { slidesPerView: 7 },
                        }}
                    >

                        {people.map((artist) => (
                            <SwiperSlide key={artist.id}>
                                <Link to={`/artist/${artist.id}`} className='artist'>

                                    <div className="artist-img">
                                        <img src={`${IMG}${artist.profile_path}`} alt={artist.name} />
                                    </div>
                                    <h3>{artist.name}</h3>
                                    <p>{artist.known_for_department}</p>

                                </Link>
                            </SwiperSlide>

                        ))}



                    </Swiper>

                </div>
            </div>
        </section>
    )
}

export default TopArtist
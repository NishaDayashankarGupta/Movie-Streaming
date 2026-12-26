import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import './Categories.css'

import romance from '../../assets/imges/romance.jpg'
import action from '../../assets/imges/action.jpg'
import horror from '../../assets/imges/horror.jpg'
import mystry from '../../assets/imges/mystry.jpg'
import scifi from '../../assets/imges/scifi.jpg'
import comedy from '../../assets/imges/comedy.jpg'
import kids from '../../assets/imges/kids.jpg'
import music from '../../assets/imges/music.jpg'
import family from '../../assets/imges/family.jpg'
import anime from '../../assets/imges/anime.jpg'
import crime from '../../assets/imges/crime.jpg'
import { Link } from 'react-router-dom';

const Categories = ({ title }) => {

   const categories = [
    { id: 1, name: "Romance", image: romance, genreId: 10749 },
    { id: 2, name: "Action", image: action, genreId: 28 },
    { id: 3, name: "Horror", image: horror, genreId: 27 },
    { id: 4, name: "Mystery", image: mystry, genreId: 9648 },
    { id: 5, name: "Sci-Fi", image: scifi, genreId: 878 },
    { id: 6, name: "Comedy", image: comedy, genreId: 35 },
    { id: 7, name: "Kids", image: kids, genreId: 10751 },
    { id: 8, name: "Music", image: music, genreId: 10402 },
    { id: 9, name: "Family", image: family, genreId: 10751 },
    { id: 10, name: "Anime", image: anime, genreId: 16 },
    { id: 11, name: "Crime", image: crime, genreId: 80 },
]

    return (
        <section className="category">
            <div className="container">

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
                        1280: { slidesPerView: 6 },
                    }}
                >
                    {categories.map((cat) => (
                        <SwiperSlide key={cat.id} className='category-slide'>

                            <Link to={`/genre/${cat.genreId}/${cat.name}`} className='category-card'>
                                <div className="img-card">
                                    <img src={cat.image} alt={cat.name} />
                                </div>
                                <h3>{cat.name}</h3>
                            </Link>
                            
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    )
}

export default Categories
import React from 'react'
import Navbar from '../../components/Navbar/Navbar'
import HeroSlider from '../../components/Hero/HeroSlider'
import MovieRow from '../../components/MovieRow/MovieRow'
import FeaturedPoster from '../../components/FeaturedPoster/FeaturedPoster'
import Categories from '../../components/Categories/Categories'
import TopArtist from '../../components/TopArtist/TopArtist'
import Footer from '../../components/Footer/Footer'

const Home = () => {
  return (
    <div>
      <Navbar />
      <HeroSlider endpoint='/movie/upcoming'/>
      <MovieRow title="Popular" endpoint= "/movie/popular"/>
      <MovieRow title="TV Shows" endpoint= "/discover/tv"/>
      <Categories title="Explore Categories"/>
      <FeaturedPoster endpoint="/movie/now_playing"/>
      
      <MovieRow title="Upcoming" endpoint= "/movie/upcoming"/>
      <MovieRow title="Top Rated" endpoint= "/movie/top_rated"/>
      <TopArtist title='Top Artist'/>
      <Footer/>
    </div>
  )
}

export default Home
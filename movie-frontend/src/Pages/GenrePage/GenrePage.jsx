import React, { useState, useEffect } from 'react'
import Navbar from '../../components/Navbar/Navbar'

import { useParams } from 'react-router-dom';
import './GenrePage.css'

// const KEY = import.meta.env.VITE_API_KEY_TMDB;

const IMG = "https://image.tmdb.org/t/p/w500";

const GenrePage = () => {

  const { id, name } = useParams();  //useparams used to read the id and name 

  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)

  const movieFilter = movies.filter((movie) => movie.poster_path)


  // when id change category null and setpage 1 
  useEffect(() => {
    setMovies([])
    setPage(1)
  }, [id])


  useEffect(() => {

    const fetchGenreMovies = async () => {
      try {

        // const response = await fetch(
        //   `https://api.themoviedb.org/3/discover/movie?api_key=${KEY}&with_genres=${id}&page=${page}`
        // )

        const response = await fetch(
          `https://movie-streaming-awom.vercel.app/api/genre/${id}?page=${page}`
        )

        const data = await response.json();
        // console.log(data);
        // setMovies(data.results)

        setMovies((prev) => [...prev, ...data.results])

      } catch (error) {
        console.log(error);

      }
    }

    fetchGenreMovies();

  }, [id, page])


  return (
    <>
      <Navbar />

      <section className='genre-page'>
        <div className="container">
          <h2 className="genre-title">{name} Movies</h2>

          <div className="genre-grid">
            {movieFilter.map((movie) => (
              <a href="#" className='genre-card' key={movie.id}>
                <div className="genre-img">
                  <img src={`${IMG}${movie.poster_path}`} alt={movie.title} />
                  <div className="rating">
                    {movie.vote_average.toFixed(1)}
                  </div>
                </div>
                <h3>{movie.title}</h3>
                <span>{movie.release_date?.slice(0, 4)}</span>
              </a>
            ))}
          </div>

          <button className='load-more' onClick={() => setPage((prev) => prev + 1)}>
            Load More
          </button>
        </div>
      </section>
    </>
  )
}

export default GenrePage
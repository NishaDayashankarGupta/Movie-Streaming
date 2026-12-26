import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeMovie } from '../../redux/watchlistSlice'
import './Wishlist.css'
import Navbar from '../../components/Navbar/Navbar'

const Wishlist = () => {

    const wishlist = useSelector((state) => state.watchlist)
    console.log(wishlist);

    const dispatch = useDispatch()

    return (
        <>
            <Navbar />

            <div className="wishlist">
                <div className="container">
                    <h1>My Wishlist</h1>
                    <p>Movies you want to watch</p>

                    <div className="wishlist-container">
                        {wishlist.map((movie) => {
                            return (
                                <div className="wishlist-card" key={movie.id}>
                                    <div className="card-img">
                                        <img
                                            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                                            alt={movie.title}
                                        />
                                    </div>

                                    <h2>{movie.title}</h2>

                                    <button
                                        className='remove-btn'
                                        onClick={() => dispatch(removeMovie(movie.id))}>
                                        Remove
                                    </button>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </>
    )
}

export default Wishlist
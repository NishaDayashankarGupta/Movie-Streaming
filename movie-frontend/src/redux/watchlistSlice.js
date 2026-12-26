import { createSlice } from "@reduxjs/toolkit";


const savedMovies = JSON.parse(
    localStorage.getItem("wishlist")
) || [] ;


const watchlistSlice = createSlice({
    name: 'watchlist',

    initialState: savedMovies,

    reducers: {
        // addMovie: (state, action) =>{
        //     state.push(action.payload)
        // }

        addMovie: (state, action)=>{
             const exist = state.some((movie) =>{
               return movie.id === action.payload.id
             })

             if(!exist){
                state.push(action.payload)

                localStorage.setItem("wishlist", JSON.stringify(state))
             }
        },

        removeMovie: (state, action) =>{
            const updatedMovies =  state.filter((movie) =>{
                return movie.id !== action.payload
            })

            localStorage.setItem("wishlist", JSON.stringify(updatedMovies))

            return updatedMovies
        }

    }
})

export const {addMovie, removeMovie} = watchlistSlice.actions;

export default watchlistSlice.reducer;
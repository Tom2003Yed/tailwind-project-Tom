import React from 'react'
import AllMovies from './AllMovies.jsx'
import MovieDetails from './MovieDetails.jsx'

function Home({ filterdMoviesByName }) {
    return (
        <div class='flex justify-between'>
            <MovieDetails />
            <AllMovies moviesList={filterdMoviesByName} />
        </div >
    )
}

export default Home
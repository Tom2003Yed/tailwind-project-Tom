import React from 'react'
import AllMovies from './AllMovies.jsx'
import MovieDetails from './MovieDetails.jsx'

function Home() {
    return (
        <div class='flex justify-between'>
            <MovieDetails />
            <AllMovies />
        </div >
    )
}

export default Home
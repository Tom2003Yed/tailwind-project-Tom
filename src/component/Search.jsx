import React from 'react'
import MovieDetails from './MovieDetails.jsx'

function Search() {
    return (
        <div class='flex'>
            <MovieDetails />
            <div class='bg-gray-600 pt-5 border-l-5 border-white'>
                <input type="text" placeholder='Movie Name' class='bg-black m-2 text-center h-12 w-35 text-white' />
                <button class='bg-black w-30 h-30 rounded-full mt-10'>Search</button>
            </div>
        </div>
    )
}

export default Search
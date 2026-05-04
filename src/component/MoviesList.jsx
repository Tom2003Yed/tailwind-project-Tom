import { AppContext } from './AppContext.jsx'
import React, { useContext } from 'react';

function MoviesList({ moviesList }) {

    const { setMovieDetails } = useContext(AppContext);

    return (
        <div>
            <div class='bg-gray-600 border-white border-y-4 flex justify-around'>
                {moviesList.slice(0, 3).map((item, index) => (
                    <div onClick={() => setMovieDetails(item)} key={index} class='text-white font-bold w-25 h-25 bg-blue-400 p-2'>{item.name}</div>
                ))}
            </div>
        </div>
    )
}

export default MoviesList
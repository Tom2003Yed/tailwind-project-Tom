import { AppContext } from './AppContext.jsx'
import React, { useContext } from 'react';

function AllMovies({ moviesList }) {

    const { movieDetails, setMovieDetails } = useContext(AppContext);

    console.log(moviesList);
    return (
        <div>
            <h4 class='text-white p-2'>AllMovies</h4>
            <div>
                {moviesList.slice(0, 5).map((item, index) => (
                    <div key={index} onClick={() => setMovieDetails(item)} className='relative border-b-4 w-25 h-20 flex items-center justify-center cursor-pointer'>
                        <img src={item.pic} alt="Image of the movie" className="absolute w-full h-full object-cover" />
                        <div className='absolute bg-black/35'></div>
                        <span className='relative text-white font-bold text-center px-1'>{item.name}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default AllMovies
import React, { useContext, useState } from 'react'
import MovieDetails from './MovieDetails.jsx'
import { AppContext } from './AppContext';

function Search() {

    const [selectVisability, setSelectVisability] = useState('invisible');

    const [foundMovies, setFoundMovies] = useState([]);

    const [selectedMovieToSearch, setSelectedMovieToSearch] = useState('');

    const { moviesList, setMovieDetails } = useContext(AppContext);

    const [selectedOption, setSelectedOption] = useState('');

    function searchMovie() {
        if (selectedMovieToSearch != '') {
            let filtered = moviesList.filter(item =>
                item.name.includes(selectedMovieToSearch)
            )
            if (filtered.length == 1) {
                setMovieDetails(filtered[0]);
                setFoundMovies([]);
                setSelectVisability('invisible');
            } else if (filtered.length > 1) {
                setFoundMovies(filtered);
                setSelectVisability('visible');
            } else {
                alert("No movie found");
            }
        } else {
            alert('Please select movie');
        }
        setSelectedMovieToSearch('');
    }

    return (
        <div class='flex'>
            <MovieDetails />
            <div class='bg-gray-600 pt-5 border-l-5 border-white flex flex-col'>

                <input value={selectedMovieToSearch} onChange={(e) => setSelectedMovieToSearch(e.target.value)} type="text" placeholder='Movie Name' class='bg-black m-2 text-center h-12 w-35 text-white' />

                <button onClick={() => searchMovie()} class='bg-black w-30 h-30 rounded-full mt-10'>Search</button>

                <select class={selectVisability} onChange={(e) => setMovieDetails(moviesList.find(movie => movie.name == e.target.value))} >
                    {foundMovies.map(movie => {
                        return <option value={movie.name}>{movie.name}</option>
                    })}
                </select>


            </div>
        </div >
    )
}

export default Search
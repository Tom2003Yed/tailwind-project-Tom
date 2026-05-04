import React, { useState, useContext } from 'react'
import { AppContext } from './AppContext';

function Delete() {

    const [selectedMovieToDelete, setSelectedMovieToDelete] = useState('');

    const { moviesList, setMoviesList } = useContext(AppContext);

    function deleteMovie() {
        if (selectedMovieToDelete != '') {
            const UpdatedList = moviesList.filter(item =>
                selectedMovieToDelete != item.name
            )
            if (UpdatedList.length != moviesList.length) {
                setMoviesList(UpdatedList);
                setSelectedMovieToDelete('');
            } else {
                alert('Movie not found...');
            }
        } else {
            alert('Please enter a movie');
        }
    }

    return (
        <div class='bg-gray-600 p-10'>
            <div class='bg-blue-400 flex flex-col items-center'>

                <h2 class='pt-5'>Delete movie :(</h2>

                <input value={selectedMovieToDelete} onChange={(e) => setSelectedMovieToDelete(e.target.value)} type="text" placeholder='Movie Name' class='bg-black text-center h-12 w-35 text-white' />

                <button onClick={() => deleteMovie()} class='bg-black w-30 h-30 rounded-full mt-5 mb-5'>Delete</button>

            </div>
        </div>
    )
}

export default Delete
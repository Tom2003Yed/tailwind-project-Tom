import React, { useState, useContext } from 'react'
import { AppContext } from './AppContext.jsx'

function Add() {

    const [movieName, setMovieName] = useState('');
    const [moviePic, setMoviePic] = useState('');
    const [movieDescription, setMovieDescription] = useState('');

    const { setMoviesList, moviesList } = useContext(AppContext);

    function addMovie() {
        if (movieDescription.length <= 200 && movieDescription.length > 0) {
            let splited = movieName.split(' ');
            let bigLetters = splited.map(word => {
                let newWord = word.charAt(0).toUpperCase() + word.slice(1);
                return newWord;
            })
            let finalName = bigLetters.join(' ');
            const temp = [...moviesList, {
                id: moviesList.length + 1,
                name: finalName,
                rate: 0,
                description: movieDescription,
                pic: moviePic,
                countClicks: 0,
                totalRate: 0
            }];

            setMoviesList(temp);
            alert('Movie added successfully');
        } else {
            alert('Movie description must be between 0 - 200 letters!');
        }
        setMovieName('');
        setMoviePic('');
        setMovieDescription('');
    }

    return (
        <div class='bg-gray-600 p-10'>
            <div class='bg-blue-300 h-100 w-inline p-10 flex justify-center'>
                <button onClick={() => {
                    addMovie();
                }} class='bg-black w-30 h-30 p-2 rounded-full mt-20 absolute mr-90'>Add movie</button>
                <div class='flex flex-col'>
                    <h2>Add a new movie</h2>
                    <input value={movieName} onChange={(e) => setMovieName(e.target.value)} type="text" placeholder='Movie Name' class='bg-black m-2 text-center h-12' />
                    <input value={moviePic} onChange={(e) => setMoviePic(e.target.value)} type="text" placeholder='Movie picture url' class='bg-black m-2 text-center h-12' />
                    <input value={movieDescription} onChange={(e) => setMovieDescription(e.target.value)} type="text" placeholder='Description' class='bg-black m-2 text-center h-20' />
                </div>
            </div>
        </div>
    )
}

export default Add



// הערך שקיבלנו מהאינפוט כל מילה מופרדת על ידי רווח


// לכל פריט במערך שקיבלנו נחפש את האות הראשונה של כל אחד ונגיד שהיא שווה לעמצה כאות גדולה

// ואז נחבר ונחזיר 
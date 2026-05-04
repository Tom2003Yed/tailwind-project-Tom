import { AppContext } from './AppContext.jsx'
import React, { useContext } from 'react';

function MovieDetails() {

    const { movieDetails, updateMovie } = useContext(AppContext); // משתמש בייבוא ומכניס כל אחד למקומו כמשתנה קונסט שבעצם שווה ליוזסטייט

    function handle(rateValue) { // מקבל ערך מספרי
        movieDetails.countClicks++; // מוסיף 1
        movieDetails.totalRate += rateValue; // אומר תוסיף לו את הערך של הפרמטר שהגיע
        movieDetails.rate = movieDetails.countClicks ? (movieDetails.totalRate / movieDetails.countClicks) : 0;
        updateMovie(movieDetails); // קריאה לפונקציה עם העותק של האובייקט שנוספו לו העדכונים לפריטים שלו
    }

    return (
        <div class='bg-gray-600 inline-full max-inline p-10'>
            <div class='bg-pink-400 text-white p-2'>
                <div class='relative inline-block'>
                    <h4>movie name: {movieDetails.name}</h4>
                    <img src={movieDetails.pic} alt='spider man' class='block text-white font-bold object-cover' />
                    <span class='absolute inset-0 flex items-center justify-center text-white font-bold'>{movieDetails.name}</span>
                </div>
                <h4 class='text-left'>Description: {movieDetails.Description}</h4>
                <div class='flex'>
                    <div onClick={() => { handle(1) }} class='text-white font-bold w-15 h-15 bg-blue-400 p-4'>1</div>
                    <div onClick={() => { handle(2) }} class='text-white font-bold w-15 h-15 bg-blue-400 p-4'>2</div>
                    <div onClick={() => { handle(3) }} class='text-white font-bold w-15 h-15 bg-blue-400 p-4'>3</div>
                    <div onClick={() => { handle(4) }} class='text-white font-bold w-15 h-15 bg-blue-400 p-4'>4</div>
                    <div onClick={() => { handle(5) }} class='text-white font-bold w-15 h-15 bg-blue-400 p-4'>5</div>
                    <div class='w-15 h-15 p-4'>{movieDetails.rate}</div>
                </div>
            </div>
        </div>
    )
}

export default MovieDetails
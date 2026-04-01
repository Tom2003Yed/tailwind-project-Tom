import React from 'react'

function MovieDetails() {
    return (
        <div class='bg-gray-600 inline-full max-inline p-10'>
            <div class='bg-pink-400 text-white p-2'>
                <h4 class='text-left'>movie name: A</h4>
                <img src='' class='text-white font-bold w-15 h-15 bg-blue-400 p-4'></img>
                <h4 class='text-left'>Description</h4>
                <div class='flex'>
                    <div class='text-white font-bold w-15 h-15 bg-blue-400 p-4'>1</div>
                    <div class='text-white font-bold w-15 h-15 bg-blue-400 p-4'>2</div>
                    <div class='text-white font-bold w-15 h-15 bg-blue-400 p-4'>3</div>
                    <div class='text-white font-bold w-15 h-15 bg-blue-400 p-4'>4</div>
                    <div class='text-white font-bold w-15 h-15 bg-blue-400 p-4'>5</div>
                    <div class='w-15 h-15 p-4'>4.2</div>
                </div>
            </div>
        </div>
    )
}

export default MovieDetails
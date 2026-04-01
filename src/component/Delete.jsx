import React from 'react'

function Delete() {
    return (
        <div class='bg-gray-600 p-10'>
            <div class='bg-blue-400 flex flex-col items-center'>
                <h2 class='pt-5'>Delete movie :(</h2>
                <input type="text" placeholder='Movie Name' class='bg-black text-center h-12 w-35 text-white' />
                <button class='bg-black w-30 h-30 rounded-full mt-5 mb-5'>Delete</button>
            </div></div>
    )
}

export default Delete
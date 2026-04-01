import React from 'react'

function Add() {
    return (
        <div class='bg-gray-600 p-10'>
            <div class='bg-blue-300 h-100 w-inline p-10 flex justify-center'>
                <button class='bg-black w-30 h-30 p-2 rounded-full mt-20 absolute mr-90'>Add movie</button>
                <div class='flex flex-col'>
                    <h2>Add a new movie</h2>
                    <input type="text" placeholder='Movie Name' class='bg-black m-2 text-center h-12' />
                    <input type="text" placeholder='Movie picture url' class='bg-black m-2 text-center h-12' />
                    <input type="text" placeholder='Description' class='bg-black m-2 text-center h-20' />
                </div>
            </div>
        </div>
    )
}

export default Add
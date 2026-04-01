import React from 'react'
import { Link } from 'react-router-dom'
import Home from './Home.jsx'

function ToolBar() {
    return (
        <div>
            <div class='p-4 bg-emerald-700 flex justify-around'>
                <Link to='/' class='text-black font-bold w-16 h-10 bg-blue-400 rounded-full p-2'>Home</Link>
                <Link to='/Delete' class='text-black font-bold w-16 h-10 bg-blue-400 rounded-full p-2'>Delete</Link>
                <Link to='/Search' class='text-black font-bold w-16 h-10 bg-blue-400 rounded-full p-2'>Search</Link>
                <Link to='Add' class='text-black font-bold w-16 h-10 bg-blue-400 rounded-full p-2'>Add</Link>
            </div>
        </div >
    )
}


export default ToolBar
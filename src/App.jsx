import './App.css'
import BestMovie from './component/BestMovie.jsx'
import ToolBar from './component/ToolBar.jsx'
import MoviesList from './component/MoviesList.jsx'
import { Route, Routes, BrowserRouter, useNavigate } from 'react-router-dom'
import Home from './component/Home.jsx'
import Delete from './component/Delete.jsx'
import Search from './component/Search.jsx'
import Add from './component/Add.jsx'
import movies from './Data/script.js'
import { useState } from 'react'
import { AppContext } from './component/AppContext.jsx'
import React, { useContext } from 'react';

function App() {

  const [moviesList, setMoviesList] = useState(movies);

  const filterdMoviesByRate = [...moviesList].sort(function (a, b) { return b.rate - a.rate });
  // console.log(filterdMoviesByRate, 'rate');

  const filterdMoviesByName = [...moviesList].sort(function (a, b) {
    if (a.name > b.name) return 1;
    if (a.name < b.name) return -1;
    return 0;
  });
  // console.log(filterdMoviesByName);

  const [movieDetails, setMovieDetails] = useState(filterdMoviesByRate[0]); // האובייקט הראשון נכנס למשתנה כ - יוזסטייט

  // בעצם הפונקציה הבאה אומרת צור משתנה שאותו אנחנו נגדיר שהוא יהיה המערך אובייקטים הראשי שלנו על ידי כך שהוא שווה ליצירה של מערך חדש שעובר על כל איבר במערך ובודק אם התז שלו תואם לתז של האובייקט שהגיע כפרמטר בקריאה של הפונקציה

  function updateMovie(updatedMovie) { // קראנו לפונקציה עם העותק של האובייקט כפרמטר
    debugger;
    let updatedMovieList = moviesList.map((item) => { // עובר על המערך הראשי שלנו
      if (item.id == updatedMovie.id) { // על כל אובייקט במערך תבדוק האם האיי די של האובייקט הנוכחי במערך האמיתי שווה לאיי די של האובייקט שהגיע כפרמטר כדי לדעת על איזה אובייקט מדובר
        return updatedMovie; // אם כן אז תחזיר את העותק עם הערכים המעודכנים
      } else {
        return item; // ואם לא אז תחזיר את האייטם הרגיל - ואז אוטומטית זה עובר לאייטם הבא ובודק
      }
    })
    setMoviesList(updatedMovieList);
  }

  return (
    <>
      <div class='mx-30' >
        <AppContext.Provider value={{ movieDetails, setMovieDetails, moviesList, setMoviesList, updateMovie }}> {/* נשלח לאפקונטקסט */}

          <BrowserRouter>

            <BestMovie />
            <ToolBar />
            <MoviesList moviesList={filterdMoviesByRate} />

            <Routes>
              <Route path='/' element={<Home filterdMoviesByName={filterdMoviesByName} />}></Route>
              <Route path='/Delete' element={<Delete />}></Route>
              <Route path='/Search' element={<Search />}></Route>
              <Route path='/Add' element={<Add />}></Route>
            </Routes>
          </BrowserRouter>
        </AppContext.Provider>
      </div >
    </>
  )
}

export default App

import './App.css'
import BestMovie from './component/BestMovie.jsx'
import ToolBar from './component/ToolBar.jsx'
import MoviesList from './component/MoviesList.jsx'
import { Route, Routes, BrowserRouter, useNavigate } from 'react-router-dom'
import Home from './component/Home.jsx'
import Delete from './component/Delete.jsx'
import Search from './component/Search.jsx'
import Add from './component/Add.jsx'

function App() {

  return (
    <>
      <div class='mx-30' >

        <BrowserRouter>

          <BestMovie />
          <ToolBar />
          <MoviesList />

          <Routes>
            <Route path='/' element={<Home />}></Route>
            <Route path='/Delete' element={<Delete />}></Route>
            <Route path='/Search' element={<Search />}></Route>
            <Route path='/Add' element={<Add />}></Route>
          </Routes>
        </BrowserRouter>
      </div>
    </>
  )
}

export default App

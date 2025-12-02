import React from 'react'
import Regsiter from '../pages/Regsiter'
import Login from '../pages/Login'
import {Routes, Route} from 'react-router-dom';
import Profilepic from '../pages/Profilepic';
import Home from '../pages/Home';

const App = () => {
  return (
    // <Regsiter />
    <Routes>
      <Route path='/' element={<Regsiter/>} />
      <Route path='/profilepic' element={<Profilepic/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/home' element={<Home/>}/>

    </Routes>
  )
}

export default App
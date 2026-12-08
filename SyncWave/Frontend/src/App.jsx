import { useState } from 'react'
import { Routes, Route } from 'react-router-dom';
import './App.css'
import Home from './pages/Home.jsx'
import Room from './pages/Room.jsx'

function App() {


  return (
    <>

      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/room/:roomid" element={<Room />} />

    </Routes>
    </>
  )
}

export default App

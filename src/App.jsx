import React from 'react'
import HomePage from './pages/home-screen';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

function App() {
  
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage/>} />
        <Route path="/meteo" element={<div>Meteo Page</div>} />
        <Route path="/about" element={<div>About Page</div>} />
      </Routes>
    </Router>
    
      
  )
}

export default App

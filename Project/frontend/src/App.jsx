import React from 'react'
import Login from './components/Login';
import Home from './components/Home';
import Signup from './components/Signup';
import { BrowserRouter,Routes,Route,Link } from 'react-router';

function App() {
  console.log("Welcome");
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
      </Routes>
    </div>
  )
}

export default App;
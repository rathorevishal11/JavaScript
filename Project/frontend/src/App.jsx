import React from 'react'
import Login from './components/Login';
import Home from './components/Home';
import Signup from './components/Signup';
import { BrowserRouter,Routes,Route,Link,Navigate } from 'react-router';

function App() {
  const user=localStorage.getItem("user")
  return (
    <div>
      <Routes>
        <Route path='/' element={user?<Home />:<Navigate to='/login'/>} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
      </Routes>
    </div>
  )
}

export default App;
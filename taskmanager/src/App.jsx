import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Login from './Login'
import Home from './Home'
import Deleted from './Deleted'
import Completed from './Completed'
import History from './History'

export default function App() {
  return (
    <Routes>
<Route path='/' element={<Login />} />
<Route path='/home' element={<Home />} />
 <Route path="/completed" element={<Completed />} />
 <Route path="/deleted" element={<Deleted />} />
 <Route path="/history" element={<History />} />


    </Routes>
  )
}

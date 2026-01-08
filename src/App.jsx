import React from 'react'
import Login from './Components/Login'
import AdminDashboard from './Components/AdminDashboard'

const App = () => {
  return (
    <div>
      <div className='grid w-[100%] h-screen place-items-center bg-white'>
      <Login />
      </div>
      <div><AdminDashboard /></div>
    </div>
    
  )
}

export default App

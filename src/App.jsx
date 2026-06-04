import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Home from './Home'
import SignIn from './SignIn'
export { Link } from 'react-router-dom'

function App() {
  return (
    <>
      <nav className='flex items-center justify-between py-4 mt-4 rounded-full bg-black px-8 max-w-7xl mx-auto sticky z-50 top-3.5'>
        <div className='flex gap-2 items-center'>
          <h1 className='text-3xl font-bold text-purple-600'>OLLY<span className='font-black text-3xl'>+</span></h1>
          <h2 className='text-sm font-medium text-gray-300'>Invoice & Receipt Generator</h2>
        </div>
        <ul className='flex items-center gap-8 text-white'>
          <li className='cursor-pointer hover:text-gray-300'><Link to="/">Home</Link></li>
          <li className='cursor-pointer hover:text-gray-300'><Link to="/">About</Link></li>
          <li className='cursor-pointer hover:text-gray-300'><Link to="/">Pricing</Link></li>
          <li className='cursor-pointer hover:text-gray-300'><Link to="signIn">Sign In</Link></li>
          <li className='bg-purple-600 hover:bg-purple-400 cursor-pointer text-white py-2 px-8 rounded-lg'><Link>Get Started</Link></li>
        </ul>
      </nav>


      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path='signIn' element={<SignIn />} />
        </Routes>
      </div>
    </>
  )
}

export default App

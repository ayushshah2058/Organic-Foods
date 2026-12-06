import React from 'react'
import { BrowserRouter, Routes, Route, Link } from "react-router";

const App = () => {
  return (
    <>
    {/* APP */}
    <div className='text-center'>
    <Link to="/products">Products</Link>
    </div>
    </>
  )
}

export default App
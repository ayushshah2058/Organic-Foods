import React from 'react'
import { BrowserRouter, Routes, Route, Link } from "react-router";

const App = () => {
  return (
    <>
    {/* APP */}
    <div className='text-center'>
    <Link to="/products">Products</Link>
    <Link to="/product-view">Product-View</Link>
    </div>
    </>
  )
}

export default App
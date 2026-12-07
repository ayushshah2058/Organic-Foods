import React from 'react'
import product from '../assets/product.js'

const ProductView = () => {

    
  return (

    <>
    {product.map((data) => (
        <div className="card p-2 py-4 border border-gray-200 hover:shadow-xl  ">
            <img src={data.img} alt="" className='w-20 p-2 '/>
            <h3 class="text-center text-lg font-medium">{data.name}</h3>
            <h4 className='text-lg font-bold text-orange-400 text-center'><span className='text-md text-gray-600 line-through'>${data.oldPrice}  </span>${data.newPrice}</h4>
            <div className='flex justify-center mt-2 '><button className='px-4 py-2 text-xs font-bold text-white  rounded-full bg-orange-400 '>Add to Cart</button></div>
        </div>
    ))}
    </>
  )
}

export default ProductView
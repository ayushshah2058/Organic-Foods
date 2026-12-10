import React from 'react'
import ProductView from '../Pages/ProductView'
import product from '../assets/product.js'
import { Link } from 'react-router'

const Cards = () => {
  return (
    <>
    {
      product.map((data,id) => (
        <div className="card p-2 py-4 border border-gray-200 hover:shadow-xl">
            
           <Link to={`/products/${id}`}> <img src={data.img} alt="" className='h-70 w-70 p-2 '/></Link>
            <h3 class="text-center text-lg font-medium">{data.name}</h3>
            <h4 className='text-lg font-bold text-orange-400 text-center'><span className='text-md text-gray-600 line-through'>${data.oldPrice}  </span>${data.newPrice}</h4>
            <div className='flex justify-center mt-2 '><button className='px-4 py-2 text-xs font-bold text-white  rounded-full bg-orange-400 '>Add to Cart</button></div>
        </div>
          
        ))
      };


        {/* <div className="card p-2 py-4 border border-gray-200 hover:shadow-xl  ">
            <img src="https://th.bing.com/th?id=OIF.JiRM3LcHE3ur%2fFHqJb5qCw&w=145&h=180&c=7&r=0&o=7&dpr=1.4&pid=1.7&rm=3" alt="" className='w-full p-2 '/>
            <h3 class="text-center text-lg font-medium">Tomato</h3>
            <h4 className='text-lg font-bold text-orange-400 text-center'><span className='text-md text-gray-600 line-through'>$99.00  </span>$90.00</h4>
            <div className='flex justify-center mt-2 '><button className='px-4 py-2 text-xs font-bold text-white  rounded-full bg-orange-400 '>Add to Cart</button></div>
        </div> */}
    </>
  )
}

export default Cards
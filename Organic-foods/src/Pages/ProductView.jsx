import React from 'react'
import product from '../assets/product.js'
import { useParams } from 'react-router';

const ProductView = () => {
    // const singleProduct = product[1]
    // console.log(singleProduct)

      const {id} = useParams()
     const singleProduct = product[id];

    
  return (

    <>
    
        <div className="card p-2 py-4 border w-80 border-gray-200 hover:shadow-xl  mx-auto ">
            <img src={singleProduct.img} alt="" className='w-80 p-2 '/>
            <h3 class="text-center text-lg font-medium">{singleProduct.name}</h3>
            <h4 className='text-lg font-bold text-orange-400 text-center'><span className='text-md text-gray-600 line-through'>${singleProduct.oldPrice}  </span>${singleProduct.newPrice}</h4>
            <div className='flex justify-center mt-2 '><button className='px-4 py-2 text-xs font-bold text-white  rounded-full bg-orange-400 '>Add to Cart</button></div>
        </div>

    </>
  )
}

export default ProductView
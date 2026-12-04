import React from 'react'
import { FaLocationArrow, FaPhone, FaVoicemail } from 'react-icons/fa'
import { MdLocationPin, MdMail } from 'react-icons/md'

const Footer = () => {
  return (
    <>
    
    <footer className='md:px-16 bg-black text-white flex justify-center gap-4 py-8'>
        
        <div className='w-full py-4 mx-4 max-w-7xl'>

        <div className='flex flex-wrap sm:flex-nowrap justify-center items-center gap-4'>
            <img src="https://wptheme.co.in/organic-html/images/header1/logo.png " className='bg-white p-2 w-85 h-20' alt="" />
            <h3 className='italic text-orange-400 text-2xl font-bold my-2 text-center'>NEWSLETTER</h3>
            <input type="text" placeholder='Email' className='px-4 py-2 w-full sm:w-md h-10 rounded-full border border-gray-400 my-2'/>
            <button className='px-4 py-2 h-10 sm:w-sm rounded-full border-0 bg-gray-600 text-white text-sm'>Subscribe Now</button>
        </div>
        <div className='my-8 grid grid-cols-2 lg:grid-cols-4 gap-4 '>
          <div className='text-sm'>
            <p className='my-2'>Lorem nam enim expedita quibusdam est sit hic inventore placeat deserunt modi nesciunt saepe. In eaque earum aspernatur nesciunt expedita!</p>
            <h4 className='flex gap-2 items-center mb-2'><MdLocationPin/> No 60 Lorem Street 6/2 Ludhiana city, India.</h4>
            <h4 className='flex gap-2 items-center mb-2'><FaPhone/> Phone - +123 456 7890</h4>
            <h4 className='flex gap-2 items-center mb-2'><MdMail/> Email - organicfoodsfruits@gmail.com</h4>
        </div>
          <div>
            <h3 className='uppercase text-orange-400 text-xl font-bold'>categories</h3>
            <hr className='w-8 border-amber-600 my-2'/>
            <ul className='text-sm/8'>
              <li>Vegatables</li>
              <li>Fruits</li>
              <li>Meats</li>
              <li>Organic Foods</li>
              <li>Others</li>
            </ul>
          </div>
          <div>
            <h3 className='uppercase text-orange-400 text-xl font-bold'>My Account</h3>
            <hr className='w-8 border-amber-600 my-2'/>
            <ul className='text-sm/8'>
              <li>Vegatables</li>
              <li>Fruits</li>
              <li>Meats</li>
              <li>Organic Foods</li>
              <li>Others</li>
            </ul>
          </div>
          <div>
            <h3 className='uppercase text-orange-400 text-xl font-bold'>Stay connected</h3>
            <hr className='w-8 border-amber-600 my-2'/>
            <ul className='text-sm/8'>
              <li>Facebook</li>
              <li>Twitter</li>
              <li>Google</li>
              <li>Youtube</li>
              <li>Linked In</li>
            </ul>
          </div>
        </div>
        </div>

    </footer>
    
    </>
  )
}

export default Footer

import { FaCartArrowDown, FaPhoneAlt, FaSearch } from "react-icons/fa";
import { MdManageAccounts, MdOutlineEmail, MdSettings } from "react-icons/md";
const Navbar = () => {
  return (
   <>
   <header>
    <div className='md:flex justify-between bg-black text-white p-2 md:px-8 lg:px-16 '>
        <div className='md:flex gap-4'>
            <p className='flex items-center gap-3'><FaPhoneAlt/> Call us : +123 456 7890</p>
            <p className='flex items-center gap-3'><MdOutlineEmail /> Email : organicfoodsfruits@gmail.com</p>
        </div>
        <div className='flex gap-4 justify-between'>
             <p className='flex items-center gap-3'><MdSettings/> Setting</p>
            <p className='flex items-center gap-3'><FaCartArrowDown/> Cart</p>
            <p className='flex items-center gap-3'><MdManageAccounts/> My Account</p>
        </div>
    </div>
    <div>
        <nav className='md:h-20 text-lg font-medium px-16 py-2 hidden md:block  '>
            <ul className='md:flex justify-around items-center '>
                <li><a href="">Home</a></li>
                <li><a href="">About us</a></li>
                <li><a href="">Shop</a></li>
                <li><a href="">Pages</a></li>
                <li><img src="https://wptheme.co.in/organic-html/images/header1/logo.png" width="140" alt="" /></li>
                <li><a href="">Gallery</a></li>
                <li><a href="">Blog</a></li>
                <li><a href="">Contact us</a></li>
                <li><a href=""><FaSearch/></a></li>
            </ul>

        </nav>
    </div>


   </header>
   
   </>
  )
}

export default Navbar;
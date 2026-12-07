import { Link } from "react-router";
import Navbar from "../Components/Navbar"
import Footer from "../Components/Footer";
import Cards from "../Components/Cards";
import { FaArrowLeft, FaArrowRight, FaCartPlus, FaSquare } from "react-icons/fa";
import { FcLike } from "react-icons/fc";


const Products = () => {
  return (
   <>
   <Navbar/>

   <div className="bg-[url(https://wptheme.co.in/organic-html/images/top-banner.jpg)] min-h-40 object-cover bg-center py-8" >
   <h1 className="text-center  text-4xl text-gray-600 font-medium"><span className="text-orange-500 font-bold">ORGANIC </span>SHOP</h1>
   <p className="text-center text-xl font-medium uppercase text-gray-600 mt-2 "><Link to="/">Home</Link> / <Link to="/products">Shop</Link></p>
   </div>
   <div className="flex justify-center">

   <main className="max-w-6xl justify-center sm:flex gap-4 my-4 mx-16 ">

    <aside className="sm:w-1/4 hidden md:block">
       <div className="text-sm space-y-4 text-gray-500 my-4">
        <p className="text-2xl font-medium pb-4 text-black uppercase">Highlights</p>
        <label for="name" className="block"> <input type="radio" /> Deals of the days </label>
        <label for="name" className="block"> <input type="radio" /> Free Shipping </label>
        <label for="name" className="block"> <input type="radio" /> Best Sellers </label>
        <label for="name" className="block"> <input type="radio" /> Feature Products</label>
       </div>
       <div className="text-sm/8 text-gray-500 my-4">
        <p className="text-2xl font-medium pb-4 text-black uppercase">cateogory</p>
        <label for="name" className="block"> <input type="radio" /> Vegatables </label>
        <label for="name" className="block"> <input type="radio" /> Fruits </label>
        <label for="name" className="block"> <input type="radio" /> Meats </label>
        <label for="name" className="block"> <input type="radio" /> Dried Foods</label>
        <label for="name" className="block"> <input type="radio" /> Organic juices</label>
       </div>
       <div className="text-sm/8 text-gray-500 my-4 ">
        <p className="text-2xl font-medium pb-4 text-black uppercase">Bestsellers</p>
        <div className="flex gap-4  ">
          <img src="https://wptheme.co.in/organic-html/images/product/04.png"  className="w-16" alt="" />
          <div className="text-sm/6">
          <h4 className="font-bold text-black">Potato</h4>
          <h4>Vegetables</h4>
         <div className="flex my-2 justify-between gap-2 lg:gap-4 w-full text-gray-500 text-2xl lg:text-3xl"> <FcLike className=" p-1 border rounded-full"/> <FaSquare className=" p-1 border rounded-full"/> <FaCartPlus className=" p-1 border rounded-full"/> </div>
          </div>
        </div>
        <div className="flex gap-4 w-full ">
          <img src="https://wptheme.co.in/organic-html/images/product/04.png"  className="w-16" alt="" />
          <div className="text-sm/6">
          <h4 className="font-bold text-black">Potato</h4>
          <h4>Vegetables</h4>
         <div className="flex my-2 justify-between gap-2 lg:gap-4 w-full text-gray-500 text-2xl lg:text-3xl"> <FcLike className=" p-1 border rounded-full"/> <FaSquare className=" p-1 border rounded-full"/> <FaCartPlus className=" p-1 border rounded-full"/> </div>
          </div>
        </div>
        <div className="flex gap-4 w-full ">
          <img src="https://wptheme.co.in/organic-html/images/product/04.png"  className="w-16" alt="" />
          <div className="text-sm/6">
          <h4 className="font-bold text-black">Potato</h4>
          <h4>Vegetables</h4>
         <div className="flex my-2 justify-between gap-2 lg:gap-4 w-full text-gray-500 text-2xl lg:text-3xl"> <FcLike className=" p-1 border rounded-full"/> <FaSquare className=" p-1 border rounded-full"/> <FaCartPlus className=" p-1 border rounded-full"/> </div>
          </div>
        </div>
       </div>
       <div className="text-sm/8 text-gray-500 my-4">
        <p className="text-2xl font-medium pb-4 text-black uppercase">tags</p>
        <div className="flex flex-wrap gap-2 ">
        <h3 for="name" className="p- px-4 bg-gray-200 text-gray-700 rounded-full">  Vegatables </h3>
        <h3 for="name" className="p- px-4 bg-gray-200 text-gray-700 rounded-full">  Fruits </h3>
        <h3 for="name" className="p- px-4 bg-gray-200 text-gray-700 rounded-full">  Meats </h3>
        <h3 for="name" className="p- px-4 bg-gray-200 text-gray-700 rounded-full">  Dried Foods</h3>
        <h3 for="name" className="p- px-4 bg-gray-200 text-gray-700 rounded-full">  Organic juices</h3>
        </div>
       </div>
        
    </aside>
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 justify-between h-fit">
      <Cards/>
      {/* <Cards/>
      <Cards/>
      <Cards/>
      <Cards/>
      <Cards/>
      <Cards/>
      <Cards/>
      <Cards/>
      <Cards/>
      <Cards/>
      <Cards/>
      <Cards/>
      <Cards/> */}
    </section>
   </main>
   </div>
    <div className="flex justify-center my-4">
      <div>
        <ul className="flex items-center space-x-4 ">
          <li>Pages</li>
          <li className="px-4 py-3 border rounded-l-full border-amber-400  active:bg-orange-400 active:text-white"> <FaArrowLeft/></li>
          <li className="rounded-full py-2 px-4 font-bold border border-orange-400 active:bg-orange-400 active:text-white">1</li>
          <li className="rounded-full py-2 px-4 font-bold border border-orange-400 active:bg-orange-400 active:text-white">2</li>
          <li className="rounded-full py-2 px-4 font-bold border border-orange-400 active:bg-orange-400 active:text-white">3</li>
          <li className="rounded-full py-2 px-4 font-bold  border border-orange-400 active:bg-orange-400 active:text-white">4</li>
          <li className="px-4 py-3 rounded-r-full border border-amber-400  active:bg-orange-400 active:text-white"> <FaArrowRight/></li>
        </ul>
      </div>
    </div>

   <Footer/>
   </>
  )
}

export default Products;
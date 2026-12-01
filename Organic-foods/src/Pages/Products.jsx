import { Link } from "react-router";
import Navbar from "../Components/Navbar"
import Footer from "../Components/Footer";


const Products = () => {
  return (
   <>
   <Navbar/>
   <div className="bg-[url(https://wptheme.co.in/organic-html/images/top-banner.jpg)] min-h-40 object-cover object-center py-8" >
   <h1 className="text-center  text-4xl text-gray-600 font-medium"><span className="text-orange-500 font-bold">ORGANIC</span>SHOP</h1>
   <p className="text-center text-xl font-medium uppercase text-gray-600 mt-2 "><Link to="/">Home</Link> / <Link to="/products">Shop</Link></p>
   </div>
   <main className="h-100">

    <aside>
        <p>Highlights</p>
        
    </aside>
   </main>

   <Footer/>
   </>
  )
}

export default Products;
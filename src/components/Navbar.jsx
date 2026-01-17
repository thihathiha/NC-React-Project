import { Link,NavLink } from "react-router";
import { useState } from "react";

function Navbar() {
  const [isOpen,setisOpen] = useState(false);

  const toggleMenu = () => {
    setisOpen(!isOpen);
  }


  return (
    <>
      <nav className="flex h-18 w-full items-center justify-between bg-sky-400 px-4 lg:h-16 lg:px-10">
        <h1 className="cursor-pointer text-xl font-bold text-white">
          <Link to="/">
            Fashion Shop
          </Link>
        </h1>

        {/* Mobile view Navigation  */}
        <span onClick={toggleMenu} className="cursor-pointer text-xl text-white lg:hidden">
          &#8801;
        </span>

        <ul className={`lg:hidden fixed bg-blue-500 inset-0 opacity-80 flex justify-center items-center flex-col gap-3 transform transition-all duration-400 ${isOpen ? "translate-x-0" : "translate-x-130"}`}>
          <li>
            <NavLink to="/" onClick={toggleMenu} className={`text-white text-3xl`}>Home</NavLink>
          </li>
          <li>
            <NavLink to="/shop" onClick={toggleMenu} className={`text-white text-3xl`}>Shop</NavLink>
          </li>
          <li>
            <NavLink to="/cart" onClick={toggleMenu} className={`text-white text-3xl`}>Cart</NavLink>
          </li>
        </ul>



        {/* Desktop view Navigation  */}
        <ul className="hidden gap-4 text-white lg:flex">
          <li>
            <NavLink to="/" className={({isActive}) => isActive ? "text-yellow-400" : "text-white" }>Home</NavLink>
          </li>
          <li>
            <NavLink to="/shop" className={({isActive}) => isActive ? "text-yellow-400" : "text-white"}>Shop</NavLink>
          </li>
          <li>
            <NavLink to="/cart" className={({isActive}) => isActive ? "text-yellow-400" : "text-white"}>Cart</NavLink>
          </li>
        </ul>
      </nav>
    </>
  );
}

export default Navbar;

// 27VP

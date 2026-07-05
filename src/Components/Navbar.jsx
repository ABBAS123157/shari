import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
const Navbar = () => {
  // react hook called useState which is used to manage the state of a component.
  // It allows you to declare a state variable and a function to update that variable.
  //  The useState hook takes an initial value as an argument and returns an array with
  //  two elements: the current state value and the function to update it.

  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky p-4 bg-gray-800 text-white">
      <div className="flex justify-between items-center w-full">
        {/* heading */}

        <div className="font-bold animate-pulse px-15">
          <h1 className="flex gap-2 text-4xl  backdrop-blur-lg bg-gradient-to-r from-red-400 via-green-300 to-violet-400 text-transparent bg-clip-text">
            Prot<span className="text-blue-500 text-4xl">Folio</span>
          </h1>
        </div>

        {/* navigation items displayed here */}

        <ul className="hidden md:flex gap-6 px-15 py-2 items-center
          bg-gradient-to-r from-red-400 via-green-300 to-violet-400 text-transparent bg-clip-text  ">
          {["/", "/about", "/content", "/projects"].map((path, i) => (
            <NavLink
            key={i}
             to={path}
             className={({ isActive }) =>`baseLink ${isActive ? "text-shadow-blue-500 bg-blue-300 px-2 py-2 rounded-full text-white" : ""}`}
             >
              {path === "/" ? "HOME" : path.replace("/", " ").toUpperCase()}
            </NavLink>
          ))}
        </ul>
        <div 
        className="md:hidden text-2xl cursor-pointer grid-rows-4"
        onClick={() => setOpen(!open)}>
          
          {open ? <FiX /> : <FiMenu />}</div>
      </div>

      {open && (
        <ul className="flex flex-col gap-4 mt-4 md:hidden text-right mx-3 items-end">
          {["/", "/about", "/content", "/projects"].map((path, i) => (
            <Link
             key={i}
             to={path} 
             onClick={() => setOpen(false)}
             className="hover:underline hover:text-blue-500 transition-all duration-300"
             >
              {path === "/" ? "Home" : path.replace("/", " ").toUpperCase()}
            </Link>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;

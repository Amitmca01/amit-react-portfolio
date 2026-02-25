import React, { useState } from "react";
import { IoHeart } from "react-icons/io5";
import { RiShoppingBag4Fill } from "react-icons/ri";
import { IoSearchSharp } from "react-icons/io5";
import { TbMenu2, TbMenu3 } from "react-icons/tb";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  return (
    <div>
      <header className="bg-teal-400 fixed top-0 left-0 right-0 z-50">
        <nav className="max-w-[1400px] mx-auto flex justify-between md:h-[14vh] h-[12vh] items-center px-6 py-3">
          {/* Logo */}
          <Link to="/" className="text-zinc-800 text-2xl font-bold">
            Gr<span className="text-green-600">O</span>cify
          </Link>

          {/* Desktop Menu */}
          <ul className="md:flex hidden space-x-10 text-zinc-800 font-medium">
            <li>
              <a
                href="#"
                className="font-semibold tracking-wider text-orange-500"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#"
                className="font-semibold tracking-wider hover:text-orange-500"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="#"
                className="font-semibold tracking-wider hover:text-orange-500"
              >
                Process
              </a>
            </li>
            <li>
              <a
                href="#"
                className="font-semibold tracking-wider hover:text-orange-500"
              >
                Contact Us
              </a>
            </li>
          </ul>

          {/* Search + Icons */}
          <div className="flex items-center gap-x-5">
            {/* Search box */}
            <div className="md:flex hidden items-center p-1 border-2 border-orange-500 rounded-full">
              <input
                type="text"
                name="text"
                id="text"
                placeholder="Search...."
                autoComplete="off"
                className="h-[4.5vh] px-3 focus:outline-none rounded-full"
              />
              <button className="bg-gradient-to-b from-red-600 to-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-1xl">
                <IoSearchSharp />
              </button>
            </div>

            {/* Nav Actions */}
            <div className="flex items-center gap-x-5">
              <a href="#" className="text-zinc-800 text-2xl">
                <IoHeart />
              </a>
              <a href="#" className="text-zinc-800 text-2xl">
                <RiShoppingBag4Fill />
              </a>

              {/* {Hamburger} */}
              <a
                href="#"
                className="text-zinc-800 text-3xl md:hidden"
                onClick={toggleMenu}
              >
                {showMenu ? <TbMenu3 /> : <TbMenu2 />}
              </a>
            </div>

            {/* Mobile menu */}
            <ul
              className={`flex flex-col gap-y-4 p-5 top-20 w-[90%]
  bg-black/30 backdrop-blur-md shadow-xl items-center font-medium md:hidden absolute rounded-lg
  transition-all duration-300
  ${showMenu ? "left-1/2 -translate-x-1/2" : "-left-full"}`}
            >
              <li>
                <a href="#" className="font-semibold tracking-wider text-white">
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="font-semibold tracking-wider text-white hover:text-black"
                >
                  About Us
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="font-semibold tracking-wider text-white hover:text-black"
                >
                  Process
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="font-semibold tracking-wider text-white hover:text-black"
                >
                  Contact Us
                </a>
              </li>

              <li className="flex gap-x-4 text-2xl text-zinc-800">
                <IoHeart />
                <RiShoppingBag4Fill />
              </li>

              <li className="flex items-center p-1 border-2 border-white rounded-full">
                <input
                  type="text"
                  placeholder="Search..."
                  autoComplete="off"
                  className="h-[4.5vh] px-3 focus:outline-none rounded-full"
                />
                <button className="bg-red-600 text-white w-10 h-10 flex justify-center items-center rounded-full">
                  <IoSearchSharp />
                </button>
              </li>
            </ul>
          </div>
        </nav>
      </header>
    </div>
  );
};

export default Navbar;

import React from "react";
import Heading from "../Heading/Heading";
import { IoIosArrowForward } from "react-icons/io";

const Footer = () => {
  return (
    <footer className="bg-zinc-100 py-20">
      <div className="flex flex-wrap gap-y-12 max-w[1400px] mx-auto px-10">
        <div className="flex-1 basis-75">
          {/* Logo */}
          <a href="#" className="text-zinc-800 text-2xl font-bold">
            Gr<span className="text-green-600">O</span>cify
          </a>
          <p className="text-zinc-600 mt-6 max-w-87.5">
            What is Lorem Ipsum? Lorem Ipsum is simply dummy text of the
            printing and typesetting industry.
          </p>
          <p className="text-zinc-800 mt-6">2026 &copy; all right reserved</p>
        </div>

        <ul className="flex-1">
          <li>
            <h5 className="text-zinc-800 text-2xl mt-4 font-bold">Company</h5>
          </li>
          <li className="mt-6">
            <a href="#" className="text-zinc-800 hover:text-orange-500">
              About
            </a>
          </li>
          <li className="mt-6">
            <a href="#" className="text-zinc-800 hover:text-orange-500">
              FAQ's
            </a>
          </li>
        </ul>

        <ul className="flex-1">
          <li>
            <h5 className="text-zinc-800 text-2xl mt-4 font-bold">Support</h5>
          </li>
          <li className="mt-6">
            <a href="#" className="text-zinc-800 hover:text-orange-500">
              Support center
            </a>
          </li>
          <li className="mt-6">
            <a href="#" className="text-zinc-800 hover:text-orange-500">
              Feedback
            </a>
          </li>
          <li className="mt-6">
            <a href="#" className="text-zinc-800 hover:text-orange-500">
              Contact
            </a>
          </li>
        </ul>

        <div className="flex-1">
          <h5>
            <h5 className="text-zinc-800 text-2xl mt-4 font-bold">
              Stay Connected
            </h5>
            <p className="mt-6  text-zinc-600">
              Questions or feedback? <br />
              we'd love to hear from you
            </p>
            <div className="flex  mt-6 bg-white rounded-lg">
              <input
                className="h-[6vh] pl-4 flex-1 focus:outline-none"
                type="email"
                id="email"
                autoComplete="off"
                placeholder="emild-address"
              />
              <button className="bg-gradient-to-b  from-orange-400 p-2 rounded-lg  text-white text-2xl hover:to-orange-600 cursor-pointer">
                <IoIosArrowForward />
              </button>
            </div>
          </h5>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

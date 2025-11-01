import React from 'react'
import { FaInstagram } from "react-icons/fa";
import { ImFacebook2 } from "react-icons/im";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";

export default function App() {
  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      {/* Card */}
      <div className="w-4/5 max-w-2xl shadow-2xl rounded-3xl overflow-hidden bg-white">
        
        {/* Upper Section */}
        <div className="bg-blue-400 h-48 w-full flex justify-center relative">
          <div className="absolute bottom-0 translate-y-1/4">
            <div className="w-40 h-40 bg-gray-500 rounded-full overflow-hidden border-5 border-blue-400 shadow-md">
              <img
                src="img.png"
                className="w-full h-full object-cover"
                alt="Profile"
              />
            </div>
          </div>
        </div>

        {/* Lower Section */}
        <div className="bg-white-400 pt-24 pb-6 flex flex-col items-center gap-6 text-center rounded-b-3xl">
          {/* Contact Info */}
          <div className=' -mt-9'>
            <p className="text-2xl font-bold">Contact Me</p>
            <p className="text-base text-gray-800 mt-1">email@gmail.com</p>
          </div>

          {/* Social Media */}
          <div className="flex gap-6 text-gray-800">
            <FaInstagram className="w-8 h-8 cursor-pointer hover:text-red-500 transition-colors duration-200" />
            <ImFacebook2  className="w-8 h-8 cursor-pointer hover:text-blue-600 transition-colors duration-200" />
            <FaSquareXTwitter className="w-8 h-8 cursor-pointer hover:text-gray-600 transition-colors duration-200" />
            <FaLinkedin className="w-8 h-8 cursor-pointer hover:text-blue-800 transition-colors duration-200" />
          </div>

          {/* Buttons */}
          <div className="flex justify-center gap-6">
            <button className="bg-blue-500 hover:bg-blue-600 rounded-2xl px-6 py-3 text-white font-medium transition-colors duration-200">
              Contact
            </button>
            <button className="bg-blue-500 hover:bg-blue-600 rounded-2xl px-6 py-3 text-white font-medium transition-colors duration-200">
              Email
            </button>
          </div>

          {/* Footer Actions */}
          <div className="flex gap-8 text-xl font-semibold text-gray-800">
            <div className="hover:text-blue-600 cursor-pointer transition-colors duration-200">Like</div>
            <div className="hover:text-blue-600 cursor-pointer transition-colors duration-200">Comment</div>
            <div className="hover:text-blue-600 cursor-pointer transition-colors duration-200">Subscribe</div>
          </div>
        </div>
      </div>
    </div>
  );
}

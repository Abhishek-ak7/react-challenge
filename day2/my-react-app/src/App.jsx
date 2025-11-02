import { useState } from "react";
import abc from "./assets/logo2.jpg";
import abc2 from "./assets/logo3.jpg";
import abc3 from "./assets/logo1.jpg";
import techImage from "./assets/tech-image.jpg";
import techImage2 from "./assets/tech-image2.jpeg";
import techImage3 from "./assets/tech-image3.jpg";
import "./App.css";
import { FaInstagram, FaFacebookSquare, FaTwitterSquare, FaLinkedin } from "react-icons/fa";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen flex  items-center  justify-around bg-gray-100">
      {/* Card */} 
      <div className="bg-white w-96 rounded-3xl shadow-2xl  hover:scale-105 duration-300">
        {/* Header background */}
        <div
          className="relative w-full h-40 bg-cover bg-center"
          style={{ backgroundImage: `url(${techImage})` }}
        >
          <img
            className="absolute left-1/2 -bottom-8 transform -translate-x-1/2 w-30 h-30 rounded-full border-4 border-black shadow-xs"
            src={abc}
            alt="profile"
          />
        </div>

        {/* Body */}
        <div className="pt-10 pb-8 bg-white text-gray text-center rounded-b-2xl">
          <h4 className="text-2xl font-semibold mb-1">Justin Case</h4>
          <p className="text-sm text-black mb-4">Software Developer</p>

          <div className="flex justify-center gap-6 mt-3">
            <FaInstagram className="w-7 h-7 cursor-pointer hover:text-pink-500 transition-colors" />
            <FaFacebookSquare className="w-7 h-7 cursor-pointer hover:text-blue-600 transition-colors" />
            <FaTwitterSquare className="w-7 h-7 cursor-pointer hover:text-sky-400 transition-colors" />
            <FaLinkedin className="w-7 h-7 cursor-pointer hover:text-blue-700 transition-colors" />
          </div>
        </div>
      </div>
         <div className="bg-white w-96 rounded-3xl shadow-2xl  hover:scale-105 duration-300">
        {/* Header background */}
        <div
          className="relative w-full h-40 bg-cover bg-center"
          style={{ backgroundImage: `url(${techImage2})` }}
        >
          <img
            className="absolute left-1/2 -bottom-8 transform -translate-x-1/2 w-30 h-30 rounded-full border-4 border-black shadow-xs"
            src={abc2}
            alt="profile"
          />
        </div>

        {/* Body */}
        <div className="pt-10 pb-8 bg-white text-gray text-center rounded-b-2xl">
          <h4 className="text-2xl font-semibold mb-1">Justin Case</h4>
          <p className="text-sm text-black mb-4">Software Developer</p>

          <div className="flex justify-center gap-6 mt-3">
            <FaInstagram className="w-7 h-7 cursor-pointer hover:text-pink-500 transition-colors" />
            <FaFacebookSquare className="w-7 h-7 cursor-pointer hover:text-blue-600 transition-colors" />
            <FaTwitterSquare className="w-7 h-7 cursor-pointer hover:text-sky-400 transition-colors" />
            <FaLinkedin className="w-7 h-7 cursor-pointer hover:text-blue-700 transition-colors" />
          </div>
        </div>
      </div>
         <div className="bg-white w-96 rounded-3xl shadow-2xl  hover:scale-105 duration-300">
        {/* Header background */}
        <div
          className="relative w-full h-40 bg-cover bg-center"
          style={{ backgroundImage: `url(${techImage3})` }}
        >
          <img
            className="absolute left-1/2 -bottom-8 transform -translate-x-1/2 w-30 h-30 rounded-full border-4 border-black shadow-xs"
            src={abc3}
            alt="profile"
          />
        </div>

        {/* Body */}
        <div className="pt-10 pb-8 bg-white text-gray text-center rounded-b-2xl">
          <h4 className="text-2xl font-semibold mb-1">Justin Case</h4>
          <p className="text-sm text-black mb-4">Software Developer</p>

          <div className="flex justify-center gap-6 mt-3">
            <FaInstagram className="w-7 h-7 cursor-pointer hover:text-pink-500 transition-colors" />
            <FaFacebookSquare className="w-7 h-7 cursor-pointer hover:text-blue-600 transition-colors" />
            <FaTwitterSquare className="w-7 h-7 cursor-pointer hover:text-sky-400 transition-colors" />
            <FaLinkedin className="w-7 h-7 cursor-pointer hover:text-blue-700 transition-colors" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

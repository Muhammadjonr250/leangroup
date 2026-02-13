

import React, { useState } from "react";
import myImage from "../assets/logo.png";
import { FaBars, FaTimes } from "react-icons/fa";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="w-full bg-white shadow-md">
      <div className="flex items-center justify-between p-4 text-[18px] max-w-[1300px] mx-auto">

 
        <div>
          <img src={myImage} alt="logo" className="w-[140px]" />
        </div>

    
        <div className="hidden md:flex gap-6">
          <a href="#products" className="text-orange-500 hover:text-gray-500 transition">
            Продукция
          </a>
          <a href="#certificates" className="hover:text-orange-500 transition">
            Сертификаты
          </a>
          <a href="#team" className="hover:text-orange-500 transition">
            Наша команда
          </a>
          <a href="#about" className="hover:text-orange-500 transition">
            О нас
          </a>
          <a href="#news" className="hover:text-orange-500 transition">
            Новости
          </a>
          <a href="#contact" className="hover:text-orange-500 transition">
            Контакты
          </a>
        </div>

        <div className="hidden md:flex gap-2">
          <button className="hover:text-orange-500 transition">RU |</button>
          <button className="hover:text-orange-500 transition">UZ</button>
        </div>


        <button
          className="md:hidden text-[25px]"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

     
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg flex flex-col gap-5 p-6 text-[18px]">

          <a onClick={() => setMenuOpen(false)} href="#products" className="hover:text-orange-500 transition">
            Продукция
          </a>

          <a onClick={() => setMenuOpen(false)} href="#certificates" className="hover:text-orange-500 transition">
            Сертификаты
          </a>

          <a onClick={() => setMenuOpen(false)} href="#team" className="hover:text-orange-500 transition">
            Наша команда
          </a>

          <a onClick={() => setMenuOpen(false)} href="#about" className="hover:text-orange-500 transition">
            О нас
          </a>

          <a onClick={() => setMenuOpen(false)} href="#news" className="hover:text-orange-500 transition">
            Новости
          </a>

          <a onClick={() => setMenuOpen(false)} href="#contact" className="hover:text-orange-500 transition">
            Контакты
          </a>

       

        </div>
      )}
    </div>
  );
}

export default Header;

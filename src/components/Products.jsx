import React from "react";

function Products() {
  return (
    <div id="products" className="px-4 md:px-10 py-12 bg-white">
      

      <h1 className="text-[24px] md:text-[32px] text-gray-900 text-center font-bold mb-10">
        Наша <span className="text-orange-500">продукция</span>
      </h1>

  
      <div className="flex flex-wrap justify-center gap-4">
        <button className="text-orange-500 border border-orange-500 rounded-[100px] px-6 py-3 hover:bg-orange-500 hover:text-white transition duration-300">
          Ламинатные тубы
        </button>

        <button className="bg-orange-500 border border-orange-500 rounded-[100px] px-6 py-3 text-white hover:scale-105 transition duration-300">
          Экструзионные тубы
        </button>

        <button className="text-orange-500 border border-orange-500 rounded-[100px] px-6 py-3 hover:bg-orange-500 hover:text-white transition duration-300">
          Другая упаковка
        </button>
      </div>

    
      <div className="flex gap-6 overflow-x-auto mt-10 pb-4 md:hidden">
        <img
          src="https://leangroup-by.com/assets/img/IMG_6285.PNG"
          alt="product"
          className="min-w-[220px] h-[280px] object-cover rounded-xl shadow-md"
        />
        <img
          src="https://leangroup-by.com/assets/img/IMG_6282.PNG"
          alt="product"
          className="min-w-[220px] h-[280px] object-cover rounded-xl shadow-md"
        />
        <img
          src="https://leangroup-by.com/assets/img/IMG_6291.PNG"
          alt="product"
          className="min-w-[220px] h-[280px] object-cover rounded-xl shadow-md"
        />
        <img
          src="https://leangroup-by.com/assets/img/IMG_6287.PNG"
          alt="product"
          className="min-w-[220px] h-[280px] object-cover rounded-xl shadow-md"
        />
      </div>

  
      <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
        <img
          src="https://leangroup-by.com/assets/img/IMG_6285.PNG"
          alt="product"
          className="w-full h-[320px] object-cover rounded-xl shadow-md "
        />
        <img
          src="https://leangroup-by.com/assets/img/IMG_6282.PNG"
          alt="product"
          className="w-full h-[320px] object-cover rounded-xl shadow-md "
        />
        <img
          src="https://leangroup-by.com/assets/img/IMG_6291.PNG"
          alt="product"
          className="w-full h-[320px] object-cover rounded-xl shadow-md "
        />
        <img
          src="https://leangroup-by.com/assets/img/IMG_6287.PNG"
          alt="product"
          className="w-full h-[320px] object-cover rounded-xl shadow-md "
        />
      </div>


      <div className="flex justify-center mt-14">
        <button className="bg-orange-500 border border-orange-500 rounded-[100px] px-8 py-4 text-white hover:scale-105 transition duration-300">
          Связаться с нами
        </button>
      </div>

    </div>
  );
}

export default Products;

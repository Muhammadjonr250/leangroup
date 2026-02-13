import React from "react";

const news = [
  {
    title: "LeanGroup серебряный призер EcoVadis!",
    date: "28.01.2022",
    img: "https://leangroup-by.com/assets/img/IMG_6285.PNG",
  },
  {
    title: "PRO EXPO 2022",
    date: "21.01.2022",
    img: "https://leangroup-by.com/assets/img/IMG_6282.PNG",
  },
  {
    title: "Туба, как вид упаковки",
    date: "16.12.2021",
    img: "https://leangroup-by.com/assets/img/IMG_6291.PNG",
  },
];

function News() {
  return (
    <div className="py-10 px-4 md:px-10" id="news">
  
      <h2 className="text-center text-[24px] md:text-[30px] font-bold mb-10">
        Новости
      </h2>

    
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {news.map((item, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-xl overflow-hidden hover:scale-105 transition-transform duration-300"
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-44 object-cover"
            />
            <div className="p-4 md:p-5">
              <p className="text-[12px] text-gray-400">{item.date}</p>
              <h3 className="font-bold text-[14px] md:text-[16px] mt-2">{item.title}</h3>
            </div>
          </div>
        ))}
      </div>

   
      <div className="text-center mt-10">
        <button className="px-6 py-3 border border-orange-500 text-orange-500 rounded-md hover:bg-orange-500 hover:text-white transition">
          Все новости
        </button>
      </div>
    </div>
  );
}

export default News;

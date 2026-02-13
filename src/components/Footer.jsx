import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-100 pt-12 pb-8 px-4 md:px-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">
        
   
        <div>
          <h1 className="text-black text-[20px] md:text-[25px] font-bold mb-4">
            Продукция
          </h1>
          <ul className="space-y-2 text-[14px] md:text-[16px]">
            <li>Ламинатные тубы</li>
            <li>Экструзионные тубы</li>
            <li>Другая упаковка</li>
          </ul>
        </div>


        <div>
          <h1 className="text-black text-[20px] md:text-[25px] font-bold mb-4">
            Компания
          </h1>
          <ul className="space-y-2 text-[14px] md:text-[16px]">
            <li>О нас</li>
            <li>Наша команда</li>
            <li>Сертификаты</li>
          </ul>
        </div>


        <div>
          <h1 className="text-black text-[20px] md:text-[25px] font-bold mb-4">
            Разделы
          </h1>
          <ul className="space-y-2 text-[14px] md:text-[16px]">
            <li>Контакты</li>
            <li>Новости</li>
            <li>Вакансии</li>
          </ul>
        </div>

        <div>
          <p className="text-xs md:text-sm mb-2">
            <span className="text-orange-500 text-[16px]">Беларусь:</span><br />
            +375 (17) 270 53 77
          </p>
          <p className="text-xs md:text-sm mb-2">
            <span className="text-orange-500 text-[16px]">Европа:</span><br />
            +48 73 111 044
          </p>
        </div>

       
        <div>
          <p className="text-xs md:text-sm mb-2">
            <span className="text-orange-500 text-[16px]">Москва:</span><br />
            +7 (495) 280 73 44
          </p>
          <p className="text-xs md:text-sm mb-2">
            <span className="text-orange-500 text-[16px]">Екатеринбург:</span><br />
            +7 (343) 346 82 06
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;

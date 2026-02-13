import React from "react";
import oCompany from "../assets/2.png";

function About() {
  return (
    <div className="text-gray-800 px-4 md:px-10 py-10" id="about">
      
      <h1 className="text-[26px] md:text-[32px] font-semibold text-gray-900 text-center mb-10">
        О компании <span className="text-orange-500">LEANGROUP</span>
      </h1>

      <div className="flex flex-col md:flex-row justify-between items-center gap-10">

   
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src={oCompany}
            alt="company"
            className="w-full max-w-[550px] h-auto rounded-xl shadow-lg"
          />
        </div>

        
        <div className="w-full md:w-1/2">
          <p className="text-gray-700 text-[16px] md:text-[18px] leading-relaxed">
            Компания ООО «ЛеанГрупп» начала свою деятельность в 1999 году и на
            сегодняшний день является ведущей компанией по производству
            ламинатных и экструзионных туб.
            <br />
            <br />
            Имея две технологии – для производства ламинатных и экструзионных
            туб, мы предлагаем вам широкий спектр возможностей. Большим
            преимуществом является собственный печатный цех в ламинате и in-line
            печать в экструзии с возможностью различных дополнительных опций
            декора. Особое внимание уделяется работе с поставщиками для контроля
            и поддержания качества производимой нами продукции.
            <br />
            <br />
            С января 2018 года компания стала членом Европейской Ассоциации
            производителей туб (ETMA), что подтверждает сильную позицию бренда и
            на рынке Европы.
          </p>
        </div>

      </div>
    </div>
  );
}

export default About;

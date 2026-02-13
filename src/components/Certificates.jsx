import React from "react";

function Certificates() {
  const certificates = [
    "https://leangroup-by.com/assets/img/ISO%2014001-2025%20rus.jpg",
    "https://leangroup-by.com/assets/img/%D0%A1%D0%B5%D1%80%D1%82%D0%B8%D1%84%D0%B8%D0%BA%D0%B0%D1%82%20TUV.jpg",
    "https://leangroup-by.com/assets/img/Rost%202023.jpg",
    "https://leangroup-by.com/assets/img/%D0%9D%D0%BE%D0%B2%D0%B0%D1%8F%20%D0%BF%D0%B0%D0%BF%D0%BA%D0%B0/Scan555.jpg",
    "https://leangroup-by.com/assets/img/Sertificate%2014001%20rus.jpg",
  ];

  return (
    <div className="px-4 md:px-10 py-10 bg-white" id="certificates">
      <h1 className="text-[24px] md:text-[32px] text-gray-900 text-center font-bold mb-10">
        Качество продукции подтверждают{" "}
        <span className="text-orange-500">сертификаты</span>
      </h1>

    
      <div className="flex gap-6 overflow-x-auto pb-4 md:hidden">
        {certificates.map((item, index) => (
          <div
            key={index}
            className="min-w-[220px] bg-white shadow-md rounded-xl overflow-hidden"
          >
            <img
              src={item}
              alt="certificate"
              className="w-full h-[300px] object-cover"
            />
          </div>
        ))}
      </div>

     
      <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-8">
        {certificates.map((item, index) => (
          <div
            key={index}
            className=""
          >
            <img
              src={item}
              alt="certificate"
              className="w-[400px] h-[300px] object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Certificates;

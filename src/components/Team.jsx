import React from "react";

const team = [
  { name: "Войшиц Дарья", role: "Заместитель директора", phone: "+375 (17) 270-53-77", image: "https://png.pngtree.com/png-clipart/20240414/original/pngtree-entrepreneur-business-woman-png-image_14809845.png" },
  { name: "Мисько Екатерина", role: "Начальник отдела", phone: "+375 (17) 270-53-77", image: "https://static.vecteezy.com/system/resources/thumbnails/050/817/702/small_2x/happy-smiling-business-woman-in-suit-with-hand-pointing-at-empty-space-standing-front-view-isolate-on-transparent-background-png.png" },
  { name: "Дмитроченко Дмитрий", role: "Начальник отдела продаж", phone: "+375 (17) 270-53-77", image: "https://static.vecteezy.com/system/resources/thumbnails/054/654/909/small/a-professional-young-man-with-neatly-styled-hair-wearing-a-light-blue-shirt-standing-with-arms-crossed-and-smiling-warmly-isolated-on-transparent-background-png.png" },
  { name: "Антух Евгений", role: "Начальник отдела", phone: "+375 (17) 270-53-77", image: "https://t4.ftcdn.net/jpg/05/97/70/81/240_F_597708187_1sZaB3nxcJQweYP7ye9alTCmyl7zyD58.png" },
  { name: "Мисник Елена", role: "Менеджер по работе", phone: "+375 (17) 270-53-77", image: "https://file.aiquickdraw.com/imgcompressed/img/compressed_c7ece1aa5770cfc2bfd4632fdb16ec60.webp" },
];

function Team() {
  return (
    <section className="py-16 bg-white" id="team">
      <div className="max-w-6xl mx-auto px-5">
        <h2 className="text-center text-[28px] md:text-[40px] font-bold mb-10">
          Наша <span className="text-orange-500">команда</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {team.map((member, index) => (
            <div key={index} className="text-center">
              <img
                src={member.image}
                alt={member.name}
                className="w-40 h-40 md:w-64 md:h-64 mx-auto rounded-full bg-gray-200 shadow-lg mb-4 object-cover hover:scale-105 transition-transform duration-300"
              />

              <h3 className="font-bold text-[18px] md:text-[20px]">{member.name}</h3>
              <p className="text-xs md:text-sm text-gray-500">{member.role}</p>
              <p className="text-xs md:text-sm text-orange-500 mt-2">{member.phone}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <button className="px-6 py-3 border border-orange-500 text-orange-500 rounded-md hover:bg-orange-500 hover:text-white transition">
            Наша команда
          </button>
        </div>
      </div>
    </section>
  );
}

export default Team;

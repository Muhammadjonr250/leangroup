import React from 'react'
import bgImagee from '../assets/13.jpg'





function Contact() {
  return (
    <div className='pt-30 border rounded-lg m-6 border-transparent shadow-lg p-4'id="contact">

    <div className="relative h-[520px] w-full flex items-center justify-between text-white bg-cover bg-center "
          style={{ backgroundImage: `url(${bgImagee})` }}>


<div>
<h1 className="text-[32px] text-gray-900 text-center p-6 font-bold">Получить подробную <span className="text-orange-500">информацию</span></h1>
<p className="text-center text-gray-700 py-2">Просто заполните форму, наш менеджер свяжетсяс вами в ближайшее время</p>


 <form className="space-y-4 pt-4">
              <input
                type="text"
                placeholder="Ваше имя"
                className=" border rounded-md px-4 py-3 bg-gray-400   "
              />
              <input
                type="text"
                placeholder="+375 (29) 0000000"
                 className=" border rounded-md px-4 py-3 bg-gray-400   "
              />
              <textarea
                placeholder="Комментарий"
                rows="4"
                className="w-[50%] border-gray-400 rounded-md px-4 py-3  bg-gray-400"
                ></textarea>

            </form>

              <button className="w-[200px] bg-orange-500 text-white py-3 rounded-md hover:bg-orange-600 transition mt-4">
                Получить информацию
              </button>

</div>

</div>
                </div>
  )
}






export default Contact;





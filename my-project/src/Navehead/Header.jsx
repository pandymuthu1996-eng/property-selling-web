import { Link } from 'react-router-dom';
import Headcontent from './Headcontent';
import menu from "../assets/menu.png";
import { useState } from 'react';
import close from "../assets/close.png"
import logo from "../assets/logo.png";
import { NavLink } from "react-router-dom";

function Header() {

  const menus = [
    { id: 1, menu: "Home", link: "/", },
    { id: 2, menu: "About us", link: "/About-us", },
    { id: 3, menu: "Apply", link: "/Apply", },
    { id: 4, menu: "Projects", link: "/Projects", },
    { id: 5, menu: "Service", link: "/Service", },
  ];

  const [toggle, settoggle] = useState(false)

  const menutoggle = () => {
    settoggle(!toggle)
  }


  return (
    <>


      <Headcontent />

      <div className='bg-gray-200 py-4 relative z-50 '>
        <div className='container mx-auto px-4 sm:px-6 md:px-10 lg:px-20 flex justify-between items-center '>
          <img src={logo} alt="logo" className='w-50' />
          {/* menu lists for lg and md */}
          <div >
            <ul className="gap-6 hidden sm:flex">
              {menus.map((item) => (
                <li key={item.id}>
                  <NavLink to={item.link} end>
                    {({ isActive }) => (
                      <span className="relative inline-block px-2 py-1">
                        {/* Link text */}
                        <span
                          className={`text-sm transition ${isActive ? "text-blue-600 font-semibold" : "text-gray-700 hover:text-blue-600"
                            }`}
                        >
                          {item.menu}
                        </span>

                        {/* Underline */}
                        <span
                          className={`absolute left-0 -bottom-1 h-0.5 bg-gray-500 transition-all duration-300 ${isActive ? "w-full" : "w-0"
                            }`}
                        ></span>
                      </span>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>

          </div>


          {/* menu icons */}
          <button className='flex sm:hidden ' onClick={menutoggle}>
            {toggle ? <img src={close} alt="menuicn" /> : <img src={menu} alt="menuicn" />}

          </button>

          {/* phoneview-menusection */}
          <div className={`fixed top-0 right-0 h-full w-2/3 bg-white shadow-lg transform transition-transform duration-500 ease-in-out sm:hidden ${toggle ? "translate-x-0" : "translate-x-full"
            }`}>

            {toggle &&
              <ul className='flex-col sm:hidden  p-6 flex gap-6 mt-16'>
                {
                  menus.map((items) => (
                    <li key={items.id}>
                      <a
                        href={items.link}
                        className="block text-gray-700 hover:text-blue-600 transition"
                        onClick={() => settoggle(false)}
                      >
                        {items.menu}
                      </a>
                    </li>
                  ))
                }

              </ul>
            }

          </div>

        </div>
      </div>
    </>

  )

};
export default Header;
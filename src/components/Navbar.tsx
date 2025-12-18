import React, { useState } from "react";
import icon from '../assets/icon.png'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="fixed top-0 z-50 w-full">
      <nav className="mb-8 relative bg-zinc-900/70 backdrop-blur-md px-8 shadow-lg/30">
        <div className="container py-4 mx-auto md:flex md:justify-between md:items-center max-w-7xl">
          <div className="flex items-center justify-between">
            <a href="/">
              <img
                className="w-auto h-12 sm:h-12"
                src={icon}
                alt="Klip Logo"
              />
            </a>

            <div className="flex md:hidden">
              <button
                onClick={handleClick}
                type="button"
                className="text-zinc-500 dark:text-zinc-200 hover:text-zinc-600 dark:hover:text-zinc-400 focus:outline-none focus:text-zinc-600 dark:focus:text-zinc-400"
                aria-label="toggle menu"
                aria-expanded={isOpen}
              >
                {!isOpen ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 8h16M4 16h16"
                    />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <div
            className={`mt-4 absolute inset-x-0 z-20 w-full px-6 py-4 transition-all duration-150 ease-in-out md:mt-0 md:p-0 md:top-0 md:relative md:w-auto md:opacity-100 md:translate-x-0 md:flex md:items-center ${
              isOpen ? "translate-opacity-100 opacity-100" : "opacity-0 -translate-opacity-100 pointer-events-none"
            } md:opacity-100 md:translate-opacity-100`}
          >
            <div className="flex flex-col md:flex-row md:mx-6 md:hidden">
              <a className="my-2 text-zinc-800 transition-colors duration-300 transform dark:text-zinc-200 hover:text-blue-500 dark:hover:text-blue-400 md:mx-4 md:my-0" href="#" >
                Home
              </a>
              <a className="my-2 text-zinc-800 transition-colors duration-300 transform dark:text-zinc-200 hover:text-blue-500 dark:hover:text-blue-400 md:mx-4 md:my-0" href="#" >
                Tasks
              </a>
              <a className="my-2 text-zinc-800 transition-colors duration-300 transform dark:text-zinc-200 hover:text-blue-500 dark:hover:text-blue-400 md:mx-4 md:my-0" href="#">
                Projetos
              </a>
              <hr className="my-4 h-0.5 border-t-0 bg-neutral-100 dark:bg-white/10" />
              <a className="my-2 text-zinc-800 transition-colors duration-300 transform dark:text-zinc-200 hover:text-blue-500 dark:hover:text-blue-400 md:mx-4 md:my-0" href="#">
                Minha conta
              </a>
            </div>

            <div className="flex items-center mt-4 md:mt-0 hidden md:flex">
                <button className="hidden mx-4 text-gray-600 transition-colors duration-300 transform md:block dark:text-gray-200 hover:text-gray-700 dark:hover:text-gray-400 focus:text-gray-700 dark:focus:text-gray-400 focus:outline-none" aria-label="show notifications">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M15 17H20L18.5951 15.5951C18.2141 15.2141 18 14.6973 18 14.1585V11C18 8.38757 16.3304 6.16509 14 5.34142V5C14 3.89543 13.1046 3 12 3C10.8954 3 10 3.89543 10 5V5.34142C7.66962 6.16509 6 8.38757 6 11V14.1585C6 14.6973 5.78595 15.2141 5.40493 15.5951L4 17H9M15 17V18C15 19.6569 13.6569 21 12 21C10.3431 21 9 19.6569 9 18V17M15 17H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                </button>

                <button type="button" className="flex items-center focus:outline-none" aria-label="toggle profile dropdown">
                    <div className="w-8 h-8 overflow-hidden border-2 rounded-full ">
                        <img 
                          src="https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=334&q=80" 
                          className="object-cover w-full h-full" 
                          alt="avatar" 
                        />
                    </div>
                </button>
            </div>

            {/* <div className="flex justify-center md:block">
              <a
                className="relative text-zinc-700 transition-colors duration-300 transform dark:text-zinc-200 hover:text-zinc-600 dark:hover:text-zinc-300"
                href="#"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3 3H5L5.4 5M7 13H17L21 5H5.4M7 13L5.4 5M7 13L4.70711 15.2929C4.07714 15.9229 4.52331 17 5.41421 17H17M17 17C15.8954 17 15 17.8954 15 19C15 20.1046 15.8954 21 17 21C18.1046 21 19 20.1046 19 19C19 17.8954 18.1046 17 17 17ZM9 19C9 20.1046 8.10457 21 7 21C5.89543 21 5 20.1046 5 19C5 17.8954 5.89543 17 7 17C8.10457 17 9 17.8954 9 19Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <span className="absolute top-0 left-0 p-1 text-xs text-white bg-blue-500 rounded-full"></span>
              </a>
            </div> */}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
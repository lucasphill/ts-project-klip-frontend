import React, { useState } from "react";

const Footer = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="mt-8 relative bg-red-900/90 px-8 shadow-lg/30">
      <div className="container px-6 py-4 mx-auto md:flex md:justify-center md:items-center max-w-7xl">
        <div className="flex items-center justify-between">
          <a href="#">
            <img
              className="w-auto h-8 sm:h-8"
              src="https://merakiui.com/images/full-logo.svg"
              alt="Meraki UI Logo"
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
          className={`rounded-b-2xl absolute inset-x-0 z-20 w-full px-6 py-4 transition-all duration-150 ease-in-out bg-zinc-900/60 backdrop-blur-md md:mt-0 md:p-0 md:top-0 md:relative md:bg-transparent md:w-auto md:opacity-100 md:translate-x-0 md:flex md:items-center ${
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
  );
};

export default Footer;
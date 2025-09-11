// src/components/Navbar.jsx
import { useState } from "react";
import { HiMenuAlt1 } from "react-icons/hi";
import { IoCallOutline } from "react-icons/io5";
import {
  Dropdown,
  DropdownItem,
  DropdownDivider,
  Button,
} from "flowbite-react";
import { FaUser, FaHeart, FaShoppingCart } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import Logo_image from "./../assets/Logo_image.png";

function AppNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header>
      {/* -------- First Top Nav -------- */}
      <nav className="bg-white dark:bg-gray-900 items-center fixed w-full z-30 top-0 start-0 border-b border-gray-200 dark:border-gray-600">
        <div className="flex flex-wrap items-center justify-between mx-auto p-4">
          <HiMenuAlt1 size={30} className="text-gray-700 dark:text-white" />

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6">
            <a href="/" className="hover:text-gray-300">
              Home
            </a>
            <Dropdown label="Category" inline>
              <DropdownItem>Web Development</DropdownItem>
              <DropdownItem>UI/UX Design</DropdownItem>
              <DropdownItem>Consulting</DropdownItem>
              <DropdownDivider />
              <DropdownItem>More…</DropdownItem>
            </Dropdown>

            <Dropdown label="Products" inline>
              <DropdownItem>Web Development</DropdownItem>
              <DropdownItem>UI/UX Design</DropdownItem>
              <DropdownItem>Consulting</DropdownItem>
              <DropdownDivider />
              <DropdownItem>More…</DropdownItem>
            </Dropdown>

            <Dropdown label="Pages" inline>
              <DropdownItem>Web Development</DropdownItem>
              <DropdownItem>UI/UX Design</DropdownItem>
              <DropdownItem>Consulting</DropdownItem>
              <DropdownDivider />
              <DropdownItem>More…</DropdownItem>
            </Dropdown>

            <Dropdown label="Blog" inline>
              <DropdownItem>Web Development</DropdownItem>
              <DropdownItem>UI/UX Design</DropdownItem>
              <DropdownItem>Consulting</DropdownItem>
              <DropdownDivider />
              <DropdownItem>More…</DropdownItem>
            </Dropdown>

            <Dropdown label="Elements" inline>
              <DropdownItem>Web Development</DropdownItem>
              <DropdownItem>UI/UX Design</DropdownItem>
              <DropdownItem>Consulting</DropdownItem>
              <DropdownDivider />
              <DropdownItem>More…</DropdownItem>
            </Dropdown>
          </div>

          {/* Call Info + Mobile Toggle */}
          <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
            <div className="flex items-center justify-center gap-2">
              <IoCallOutline />
              <span>+123 ( 456 ) ( 7890 )</span>
            </div>
            <button
              data-collapse-toggle="navbar-sticky"
              type="button"
              className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
              aria-controls="navbar-sticky"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className="w-5 h-5"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 17 14"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M1 1h15M1 7h15M1 13h15"
                />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* -------- Second Top Nav (Below) -------- */}
      <nav className="bg-gray-50 dark:bg-gray-800 fixed w-full h-21 items-center justify-between z-20 top-16 start-0 border-b border-gray-200 dark:border-gray-700">
        <div className="flex mx-auto h-11.5 flex-wrap items-center justify-between px-4">
          {/* Left - Logo */}
          <div className="text-xl font-bold text-blue-600">
            <img src={Logo_image} alt="" />
          </div>

          {/* Center - Search Bar */}
          <div className="flex-1 px-6 w-full h-full flex justify-center">
            <div className="flex w-[700px] h-full items-center border-none rounded-md overflow-hidden dark:bg-gray-700 dark:border-gray-600">
              {/* Input */}
              <input
                type="text"
                placeholder="Search products..."
                className="flex-1 w-full h-full px-4 py-2 border-gray-400 bg-transparent focus:outline-none dark:text-white"
              />

              {/* Right side group (Dropdown + Button) */}
              <div className="flex items-center h-full">
                {/* Dropdown */}
                <select className="h-full px-3 bg-gray-100 border-gray-300 dark:text-white focus:outline-none">
                  <option>All</option>
                  <option>Electronics</option>
                  <option>Clothing</option>
                  <option>Books</option>
                </select>

                {/* Button */}
                <button className="px-4 py-4 bg-orange-600 text-white hover:bg-orange-500 cursor-pointer focus:outline-none">
                  <CiSearch size={20} className="text-white font-bold"/>
                </button>
              </div>
            </div>
          </div>

          {/* Right - Account / Wishlist / Cart */}
          <div className="flex items-center gap-6 text-gray-700 dark:text-gray-200">
            <a href="#" className="flex items-center gap-1 hover:text-blue-600">
              <FaUser /> <span className="hidden md:inline">Account</span>
            </a>
            <a href="#" className="flex items-center gap-1 hover:text-blue-600">
              <FaHeart /> <span className="hidden md:inline">Wishlist</span>
            </a>
            <a href="#" className="flex items-center gap-1 hover:text-blue-600">
              <FaShoppingCart /> <span className="hidden md:inline">Cart</span>
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default AppNavbar;

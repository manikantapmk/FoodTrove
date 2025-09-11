 <nav className="bg-gray-800 p-4 flex justify-between items-center">
      {/* Logo / Brand */}
      <div className="text-white text-xl font-bold">My App</div>

      {/* Desktop Menu */}
      <div className="hidden md:flex space-x-6 text-white">
        <a href="/" className="hover:text-gray-300">Home</a>
        <a href="/about" className="hover:text-gray-300">About</a>

        <Dropdown label="Services" inline>
          <DropdownItem>Web Development</DropdownItem>
          <DropdownItem>UI/UX Design</DropdownItem>
          <DropdownItem>Consulting</DropdownItem>
          <DropdownDivider />
          <DropdownItem>More…</DropdownItem>
        </Dropdown>

        <a href="/contact" className="hover:text-gray-300">Contact</a>
      </div>

      {/* Mobile Menu (Hamburger) */}
      <div className="md:hidden">
        <Button color="gray" pill onClick={() => setIsOpen(!isOpen)} className="focus:ring-0">
          <HiMenu className="text-white w-6 h-6" />
        </Button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="absolute top-16 right-4 bg-white rounded-lg shadow-md w-48 p-2 md:hidden z-50">
          <a href="/" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md">Home</a>
          <a href="/about" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md">About</a>

          <Dropdown label="Services" inline>
            <DropdownItem>Web Development</DropdownItem>
            <DropdownItem>UI/UX Design</DropdownItem>
            <DropdownItem>Consulting</DropdownItem>
          </Dropdown>

          <a href="/contact" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md">Contact</a>
        </div>
      )}
    </nav>
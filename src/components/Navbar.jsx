function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-black text-yellow-400">
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <img src="/logo.png" alt="WLFI" className="h-6" />
        <span className="font-bold text-lg">World Liberty Financial</span>
      </div>

      {/* Menu */}
      <div className="flex space-x-6 text-sm">
        <a href="#" className="hover:text-white">
          Products
        </a>
        <a href="#" className="hover:text-white">
          WLFI
        </a>
        <a href="#" className="hover:text-white">
          Company
        </a>
      </div>
    </nav>
  );
}

export default Navbar;

import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { MdOutlinePerson, MdOutlineShoppingCart, MdFavorite, MdMenu, MdClose } from "react-icons/md";
import { useAppContext } from "../../context/useAppContext.js";
import { FaSearch } from "react-icons/fa";

export default function Header() {
  const { cart, wishlist, isAuthenticated, currentUser, setIsAuthenticated, setCurrentUser } = useAppContext();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsMenuOpen(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsAuthenticated(false);
    setCurrentUser(null);
    navigate("/login");
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className="w-full bg-[#f5f1eb] font-serif border-b border-[#d4c5b0] sticky top-0 z-50 shadow-sm">
        <div className="py-4 px-6 lg:px-12">
          <div className="flex h-20 items-center justify-between gap-4">
            {/* Logo */}
            <div className="shrink-0">
              <NavLink 
                to="/" 
                className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-wider text-[#2c1810] hover:text-[#8b6f47] transition-colors"
              >
                NOICE
              </NavLink>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex">
              <ul className="flex gap-8 xl:gap-10 text-xs font-semibold tracking-[0.2em] uppercase">
                <li>
                  <NavLink 
                    to="/" 
                    className={({ isActive }) => 
                      `relative group transition-colors ${isActive ? 'text-[#2c1810]' : 'text-[#6b5d4f] hover:text-[#2c1810]'}`
                    }
                  >
                    Home
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#8b6f47] group-hover:w-full transition-all duration-300"></span>
                  </NavLink>
                </li>
                <li>
                  <NavLink 
                    to="/products" 
                    className={({ isActive }) => 
                      `relative group transition-colors ${isActive ? 'text-[#2c1810]' : 'text-[#6b5d4f] hover:text-[#2c1810]'}`
                    }
                  >
                    Collection
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#8b6f47] group-hover:w-full transition-all duration-300"></span>
                  </NavLink>
                </li>
                <li>
                  <NavLink 
                    to="/contact" 
                    className={({ isActive }) => 
                      `relative group transition-colors ${isActive ? 'text-[#2c1810]' : 'text-[#6b5d4f] hover:text-[#2c1810]'}`
                    }
                  >
                    Contact
                    <span className="absolute -bottom-1 left-0 h-px bg-[#8b6f47] group-hover:w-full transition-all duration-300"></span>
                  </NavLink>
                </li>
              </ul>
            </nav>

            {/* Desktop Search Bar */}
            <form onSubmit={handleSearch} className="hidden lg:flex flex-1 max-w-sm mx-4">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search our collection..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border border-[#d4c5b0] rounded-sm py-2.5 pl-4 pr-11 text-sm focus:outline-none focus:ring-1 focus:ring-[#8b6f47] focus:border-[#8b6f47] text-[#2c1810] placeholder-[#a08968] transition-all font-light shadow-sm"
                />
                <button 
                  type="submit" 
                  className="absolute right-1 top-1/2 -translate-y-1/2 p-2 bg-[#f5f1eb] rounded-sm border border-[#d4c5b0] hover:border-[#8b6f47] hover:bg-[#8b6f47] text-[#6b5d4f] hover:text-white transition-all"
                >
                  <FaSearch size={13} />
                </button>
              </div>
            </form>

            {/* Desktop User Actions */}
            <div className="hidden lg:flex items-center gap-3 xl:gap-5">
              {/* Language Selector */}
              <select className="cursor-pointer text-xs font-light bg-white border border-[#d4c5b0] text-[#6b5d4f] focus:outline-none focus:border-[#8b6f47] px-3 py-1.5 rounded-sm uppercase tracking-wider shadow-sm hover:border-[#8b6f47] transition-all" name="language" id="english">
                <option value="english" className="bg-white">EN</option>
                <option value="nepal" className="bg-white">NEP</option>
                <option value="japanese" className="bg-white">Jap</option>
              </select>

              {/* Auth Section */}
              {isAuthenticated ? (
                <NavLink to="/user/profile" className="flex items-center gap-2 hover:text-[#8b6f47] transition-colors group">
                  <div className="w-8 h-8 rounded-sm bg-white border border-[#d4c5b0] flex items-center justify-center text-[#8b6f47] font-semibold text-xs group-hover:border-[#8b6f47] group-hover:shadow-md transition-all">
                    {currentUser?.name?.charAt(0).toUpperCase() || <MdOutlinePerson className="text-lg" />}
                  </div>
                  <span className="font-light text-xs text-[#6b5d4f] group-hover:text-[#2c1810] uppercase tracking-wider">
                    {currentUser?.name?.split(' ')[0] || "Profile"}
                  </span>
                </NavLink>
              ) : (
                <div className="flex items-center gap-2">
                  <NavLink
                    to="/login"
                    className={({ isActive }) => `
                      relative flex items-center justify-center rounded-sm font-semibold 
                      transition-all duration-300 ease-in-out focus:outline-none border
                      text-xs px-5 py-2 uppercase tracking-widest shadow-sm
                      ${isActive 
                        ? "text-white bg-[#2c1810] border-[#2c1810]" 
                        : "text-[#6b5d4f] bg-white border-[#d4c5b0] hover:text-[#2c1810] hover:border-[#8b6f47] hover:shadow-md"}
                    `}
                  >
                    Log In
                  </NavLink>

                  <NavLink
                    to="/signup"
                    className={({ isActive }) => `
                      relative flex items-center justify-center rounded-sm font-semibold 
                      transition-all duration-300 ease-in-out focus:outline-none border
                      text-xs px-5 py-2 uppercase tracking-widest shadow-md
                      ${isActive 
                        ? "text-white bg-[#2c1810] border-[#2c1810]" 
                        : "text-white bg-[#8b6f47] border-[#8b6f47] hover:bg-[#a0866b] hover:border-[#a0866b] hover:shadow-lg"}
                    `}
                  >
                    Join
                  </NavLink>
                </div>
              )}

              {/* Cart & Wishlist */}
              <div className="flex items-center gap-3 ml-2 pl-3 border-l border-[#d4c5b0]">
                <NavLink to="/wishlist" className="relative group">
                  <MdFavorite className="text-xl text-[#6b5d4f] group-hover:text-[#dc2626] group-hover:scale-110 transition-all duration-200" />
                  {wishlist.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-[#dc2626] text-white text-[10px] rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-md">
                      {wishlist.length}
                    </span>
                  )}
                </NavLink>
                <NavLink to="/cart" className="relative group">
                  <MdOutlineShoppingCart className="text-xl text-[#6b5d4f] group-hover:text-[#8b6f47] group-hover:scale-110 transition-all duration-200" />
                  {cart.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-[#8b6f47] text-white text-[10px] rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-md">
                      {cart.length}
                    </span>
                  )}
                </NavLink>
              </div>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              className="lg:hidden text-2xl p-2 text-[#6b5d4f] hover:text-[#2c1810] transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <MdClose /> : <MdMenu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-20 left-0 w-full bg-[#f5f1eb] z-50 border-t border-[#d4c5b0] shadow-xl">
            <nav className="px-4 py-6">
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="mb-6">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search our collection..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white border border-[#d4c5b0] rounded-sm py-2.5 pl-4 pr-11 text-sm focus:outline-none focus:ring-1 focus:ring-[#8b6f47] text-[#2c1810] placeholder-[#a08968] font-light shadow-sm"
                  />
                  <button 
                    type="submit" 
                    className="absolute right-1 top-1/2 -translate-y-1/2 p-2 bg-[#f5f1eb] rounded-sm border border-[#d4c5b0] text-[#6b5d4f] hover:bg-[#8b6f47] hover:text-white transition-all"
                  >
                    <FaSearch size={13} />
                  </button>
                </div>
              </form>

              <ul className="flex flex-col gap-1 text-sm font-semibold tracking-widest uppercase">
                <li>
                  <NavLink 
                    to="/" 
                    className="block py-3 px-4 hover:bg-white rounded-sm transition-colors text-[#6b5d4f] hover:text-[#2c1810]" 
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Home
                  </NavLink>
                </li>
                <li>
                  <NavLink 
                    to="/products" 
                    className="block py-3 px-4 hover:bg-white rounded-sm transition-colors text-[#6b5d4f] hover:text-[#2c1810]" 
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Collection
                  </NavLink>
                </li>
                <li>
                  <NavLink 
                    to="/contact" 
                    className="block py-3 px-4 hover:bg-white rounded-sm transition-colors text-[#6b5d4f] hover:text-[#2c1810]" 
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Contact
                  </NavLink>
                </li>

                <div className="border-t border-[#d4c5b0] my-4"></div>

                {isAuthenticated ? (
                  <>
                    <li>
                      <NavLink 
                        to="/user/profile" 
                        className="block py-3 px-4 hover:bg-white rounded-sm text-[#6b5d4f] hover:text-[#2c1810] transition-colors" 
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Profile ({currentUser?.name?.split(' ')[0]})
                      </NavLink>
                    </li>
                    <li>
                      <button 
                        onClick={handleLogout} 
                        className="block w-full text-left py-3 px-4 hover:bg-red-50 rounded-sm text-red-600 font-bold transition-colors"
                      >
                        Logout
                      </button>
                    </li>
                  </>
                ) : (
                  <>
                    <li>
                      <NavLink 
                        to="/login" 
                        className="block py-3 px-4 hover:bg-white rounded-sm text-[#6b5d4f] hover:text-[#2c1810] transition-colors" 
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Login
                      </NavLink>
                    </li>
                    <li>
                      <NavLink 
                        to="/signup" 
                        className="block py-3 px-4 hover:bg-white rounded-sm text-[#8b6f47] font-bold transition-colors" 
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Join Now
                      </NavLink>
                    </li>
                  </>
                )}

                <div className="border-t border-[#d4c5b0] my-4"></div>

                {/* Mobile Cart & Wishlist */}
                <li className="flex items-center justify-around py-2">
                  <NavLink 
                    to="/wishlist" 
                    className="flex items-center gap-2 py-2 px-4 hover:bg-white rounded-sm transition-colors text-[#6b5d4f] hover:text-[#2c1810]"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <MdFavorite className="text-lg" />
                    <span className="text-xs">Wishlist ({wishlist.length})</span>
                  </NavLink>
                  <NavLink 
                    to="/cart" 
                    className="flex items-center gap-2 py-2 px-4 hover:bg-white rounded-sm transition-colors text-[#6b5d4f] hover:text-[#2c1810]"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <MdOutlineShoppingCart className="text-lg" />
                    <span className="text-xs">Cart ({cart.length})</span>
                  </NavLink>
                </li>
              </ul>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
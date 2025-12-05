import React from 'react';
import { MapPin, Menu, X, UserCircle } from 'lucide-react';

const Navigation = ({ activePage, setActivePage, isMobileMenuOpen, setIsMobileMenuOpen, user, logout }) => (
  <nav className="bg-white shadow-md fixed w-full z-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between h-16">
        {/* Logo */}
        <div className="flex items-center cursor-pointer" onClick={() => setActivePage('home')}>
          <div className="flex-shrink-0 flex items-center text-blue-600">
            <MapPin className="h-8 w-8" />
            <span className="ml-2 text-xl font-bold text-gray-800">TravelMERN</span>
          </div>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {['Home', 'Tours', 'About', 'Contact'].map((item) => (
            <button
              key={item}
              onClick={() => setActivePage(item.toLowerCase())}
              className={`${
                activePage === item.toLowerCase() ? 'text-blue-600 font-semibold' : 'text-gray-600 hover:text-blue-500'
              } transition duration-150 ease-in-out`}
            >
              {item}
            </button>
          ))}
          
          {/* Admin Panel Button: Only visible to Admins */}
          {user && user.role === 'admin' && (
             <button 
               onClick={() => setActivePage('admin')}
               className="bg-indigo-900 text-white px-4 py-2 rounded-md hover:bg-indigo-800 text-sm font-semibold shadow-sm"
             >
               Admin Panel
             </button>
          )}

          {/* User Auth Buttons */}
          {user ? (
            <div className="flex items-center gap-4">
                {/* User Profile Button */}
                <button 
                  onClick={() => setActivePage('profile')} 
                  className="text-gray-800 font-semibold flex items-center gap-2 hover:text-blue-600 transition"
                  title="View Profile"
                >
                    <UserCircle className="h-5 w-5"/> {user.username}
                </button>
                <button onClick={logout} className="bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600 text-sm">Logout</button>
            </div>
          ) : (
            <div className="flex gap-2">
                <button onClick={() => setActivePage('login')} className="text-gray-600 hover:text-blue-600 font-semibold">Login</button>
                <button onClick={() => setActivePage('register')} className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 text-sm">Register</button>
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-600">
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
    </div>

    {/* Mobile Menu Dropdown */}
    {isMobileMenuOpen && (
      <div className="md:hidden bg-white border-t">
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {['Home', 'Tours', 'About', 'Contact'].map((item) => (
            <button
              key={item}
              onClick={() => { setActivePage(item.toLowerCase()); setIsMobileMenuOpen(false); }}
              className="block w-full text-left px-3 py-2 text-base font-medium text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-md"
            >
              {item}
            </button>
          ))}
          
          {/* Mobile Profile Link */}
          {user && (
            <button
              onClick={() => { setActivePage('profile'); setIsMobileMenuOpen(false); }}
              className="block w-full text-left px-3 py-2 text-base font-medium text-gray-600 hover:bg-gray-50 rounded-md"
            >
              My Profile ({user.username})
            </button>
          )}

          {/* Mobile Admin Link */}
          {user && user.role === 'admin' && (
             <button
               onClick={() => { setActivePage('admin'); setIsMobileMenuOpen(false); }}
               className="block w-full text-left px-3 py-2 text-base font-medium text-indigo-600 hover:bg-gray-50 rounded-md"
             >
               Admin Panel
             </button>
          )}
        </div>
      </div>
    )}
  </nav>
);

export default Navigation;
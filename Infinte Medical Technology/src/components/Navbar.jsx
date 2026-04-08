import logo from '../images/logo.png';
import { Link } from 'react-router-dom';

export default function Navbar({ onLogout }) {
  const user = JSON.parse(sessionStorage.getItem('user') || '{}');

  return (
    <nav className="bg-slate-800 border-b border-slate-700 sticky top-0 z-40 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img src={logo} alt="Infinity Medical Technology" className="h-10 rounded-full shadow-lg" />
            <span className="text-xl font-bold text-white hidden sm:inline">Infinity Medical Technology</span>
          </div>

          {/* Menu Links */}
          <div className="hidden md:flex space-x-8">
            <Link to="/patient-list" className="text-slate-300 hover:text-cyan-400 transition duration-200">Patients</Link>
            <Link to="/profile" className="text-slate-300 hover:text-cyan-400 transition duration-200">Profile</Link>
          </div>

          {/* User Section */}
          <div className="flex items-center space-x-4">
            <span className="text-sm text-slate-300 hidden sm:inline">
              {user.username} <span className="text-xs bg-cyan-900/50 text-cyan-300 px-2 py-1 rounded ml-2 capitalize border border-cyan-600/30">{user.role}</span>
            </span>
            <button
              onClick={onLogout}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition duration-200 text-sm font-semibold"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

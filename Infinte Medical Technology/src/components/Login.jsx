import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../images/logo.png';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!username || !password || !role) {
      setError('All fields are required');
      return;
    }

    // Store login data in sessionStorage
    sessionStorage.setItem('user', JSON.stringify({ username, role }));
    
    // Navigate to respective dashboard
    const dashboardRoutes = {
      admin: '/admin-dashboard',
      doctor: '/doctor-dashboard',
      staff: '/staff-dashboard',
      patient: '/patient-dashboard'
    };
    
    navigate(dashboardRoutes[role]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-800 rounded-xl shadow-2xl p-8 border border-slate-700">
        {/* Logo Section */}
        <div className="text-center mb-8">
          {/* <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-full mb-4 shadow-glow relative">
          </div> */}
            <img src={logo} alt="Infinity Medical Technology" className="inline-flex items-center justify-center h-20 rounded-full shadow-lg" />
          <h1 className="text-4xl font-bold text-white">Infinity</h1>
          <p className="text-cyan-400 mt-2 text-sm tracking-widest font-semibold">MEDICAL TECHNOLOGY</p>
          <p className="text-slate-300 mt-4 text-lg">Welcome Back</p>
          <p className="text-slate-400 text-sm">Sign in to access your secure dashboard</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-3 bg-red-900/30 border border-red-500 text-red-200 rounded-lg text-sm">
            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-200 mb-2">
              Email Address
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent rounded-lg transition"
              placeholder="doctor@hospital.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-200 mb-2">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent rounded-lg transition"
                placeholder="••••••••"
                required
              />
              <svg className="absolute right-3 top-3.5 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-200 mb-2">
              Select Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent rounded-lg transition appearance-none cursor-pointer"
              required
            >
              <option value="">Choose your role</option>
              <option value="admin">Admin</option>
              <option value="doctor">Doctor</option>
              <option value="staff">Staff</option>
              <option value="patient">Patient</option>
            </select>
          </div>

          <div className="flex items-center justify-between pt-2">
            <label className="flex items-center">
              <input type="checkbox" className="w-4 h-4 bg-slate-700 border border-slate-600 rounded cursor-pointer accent-cyan-500" />
              <span className="ml-2 text-sm text-slate-300">Remember me</span>
            </label>
            <a href="#" className="text-sm text-cyan-400 hover:text-cyan-300 transition">Forgot password?</a>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white font-semibold rounded-lg hover:from-cyan-600 hover:to-cyan-700 hover:shadow-glow transform hover:-translate-y-0.5 transition duration-200 mt-6"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}

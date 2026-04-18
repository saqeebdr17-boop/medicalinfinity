import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../utils/userAuth';
import { validation } from '../utils/profileValidation';
import { useUser } from '../contexts/UserContext';
import { useTheme } from '../contexts/ThemeContext';
import logo from '../images/logo.png';

export default function Login() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('patient'); // Default role
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [currentTeam, setCurrentTeam] = useState('main'); // Team state
  const [showTeamMenu, setShowTeamMenu] = useState(false); // Team menu visibility
  const navigate = useNavigate();
  const { initializeFromLogin } = useUser();
  const { isDarkMode, toggleTheme } = useTheme();

  const teams = [
    { id: 'main', label: 'Main Team', icon: '🏥' },
    { id: 'secondary', label: 'Secondary Team', icon: '🔬' },
    { id: 'urgent', label: 'Urgent Care', icon: '🚑' },
  ];

  const roles = [
    { id: 'patient', label: 'Patient', icon: '👤' },
    { id: 'doctor', label: 'Doctor', icon: '👨‍⚕️' },
    { id: 'staff', label: 'Staff', icon: '👥' },
    { id: 'admin', label: 'Admin', icon: '⚙️' },
  ];

  const validateForm = () => {
    const errs = {};

    if (!name.trim()) {
      errs.name = 'Full name is required';
    } else if (!validation.validateName(name).isValid) {
      errs.name = validation.validateName(name).error;
    }

    if (!email.trim()) {
      errs.email = 'Email is required';
    } else if (!validation.validateEmail(email).isValid) {
      errs.email = 'Please enter a valid email';
    }

    if (!password.trim()) {
      errs.password = 'Password is required';
    } else if (password.length < 6) {
      errs.password = 'Password must be at least 6 characters';
    }

    if (!role) {
      errs.role = 'Please select a role';
    }

    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validateForm();

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setIsLoading(true);
    setErrors({});

    // Simulate login API call
    setTimeout(() => {
      const result = loginUser(name, password, role);

      if (result && result.success) {
        // Save user info to sessionStorage for profile access
        sessionStorage.setItem('userName', name);
        sessionStorage.setItem('userEmail', email);
        sessionStorage.setItem('userRole', role);
        sessionStorage.setItem('userTeam', currentTeam);
        sessionStorage.setItem('user', JSON.stringify({ username: name, email, role, team: currentTeam }));

        // Initialize UserContext with login data
        initializeFromLogin({
          name,
          email,
          role,
        });

        // Navigate based on role
        const dashboardMap = {
          patient: '/patient-dashboard',
          doctor: '/doctor-dashboard',
          staff: '/staff-dashboard',
          admin: '/admin-dashboard',
        };
        navigate(dashboardMap[role] || '/patient-dashboard', { replace: true });
      } else {
        setErrors({ submit: result?.error || 'Login failed. Please try again.' });
      }
      setIsLoading(false);
    }, 500);
  };

  const handleChange = (e) => {
    const { name: fieldName, value } = e.target;
    if (fieldName === 'name') setName(value);
    else if (fieldName === 'email') setEmail(value);
    else if (fieldName === 'password') setPassword(value);
    else if (fieldName === 'role') setRole(value);

    if (errors[fieldName]) {
      setErrors(prev => ({ ...prev, [fieldName]: '' }));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center p-4 transition-colors duration-300">
      <div className="w-full max-w-md bg-white dark:bg-slate-800 rounded-xl shadow-2xl p-8 border border-slate-200 dark:border-slate-700 transition-colors duration-300 relative">
        {/* Theme Toggle & Team Switch Buttons */}
        <div className="absolute top-4 right-4 flex items-center gap-2">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="flex items-center justify-center w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-700 border-2 border-slate-300 dark:border-slate-600 hover:border-cyan-500 dark:hover:border-cyan-400 transition-all text-lg"
            title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label="Toggle theme"
          >
            {isDarkMode ? '🌞' : '🌙'}
          </button>

          {/* Team Switch Button */}
          <div className="relative">
            <button
              onClick={() => setShowTeamMenu(!showTeamMenu)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 border-2 border-slate-300 dark:border-slate-600 hover:border-cyan-500 dark:hover:border-cyan-400 transition-all text-sm font-medium text-slate-700 dark:text-slate-300"
              title="Switch team"
            >
              <span className="text-lg">👥</span>
              <span className="hidden sm:inline">{teams.find(t => t.id === currentTeam)?.label}</span>
            </button>

            {/* Team Dropdown Menu */}
            {showTeamMenu && (
              <div className="absolute top-12 right-0 bg-white dark:bg-slate-700 border-2 border-slate-300 dark:border-slate-600 rounded-lg shadow-lg z-10 min-w-max">
                {teams.map((team) => (
                  <button
                    key={team.id}
                    onClick={() => {
                      setCurrentTeam(team.id);
                      setShowTeamMenu(false);
                    }}
                    className={`w-full px-4 py-2 text-left flex items-center gap-2 transition-all text-sm ${
                      currentTeam === team.id
                        ? 'bg-cyan-500/20 text-cyan-600 dark:text-cyan-400 border-l-2 border-cyan-500'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-600'
                    }`}
                  >
                    <span className="text-lg">{team.icon}</span>
                    <span>{team.label}</span>
                    {currentTeam === team.id && <span className="ml-auto">✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        {/* Logo Section */}
        <div className="text-center mb-8">
          <img src={logo} alt="Infinity Medical Technology" className="inline-flex items-center justify-center h-20 rounded-full shadow-lg" />
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white">Infinity</h1>
          <p className="text-cyan-600 dark:text-cyan-400 mt-2 text-sm tracking-widest font-semibold">MEDICAL TECHNOLOGY</p>
          <p className="text-slate-700 dark:text-slate-300 mt-4 text-lg">Welcome Back</p>
          <p className="text-slate-600 dark:text-slate-400 text-sm">Sign in to access your secure dashboard</p>
        </div>

        {/* Error Message */}
        {errors.submit && (
          <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/30 border border-red-300 dark:border-red-500 text-red-800 dark:text-red-200 rounded-lg text-sm transition-colors duration-300">
            {errors.submit}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
              Full Name <span className="text-red-500 dark:text-red-400">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={name}
              onChange={handleChange}
              disabled={isLoading}
              className={`w-full px-4 py-3 rounded-lg border-2 transition-all focus:outline-none ${errors.name
                ? 'border-red-500 bg-red-50 dark:bg-red-900/20 text-slate-900 dark:text-white'
                : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:border-cyan-500'
                }`}
              placeholder="Dr. John Smith"
              required
            />
            {errors.name && <p className="text-red-600 dark:text-red-400 text-sm mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
              Email Address <span className="text-red-500 dark:text-red-400">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={email}
              onChange={handleChange}
              disabled={isLoading}
              className={`w-full px-4 py-3 rounded-lg border-2 transition-all focus:outline-none ${errors.email
                ? 'border-red-500/50 bg-red-900/20 text-white'
                : 'border-slate-600/50 bg-slate-700/30 text-white focus:border-cyan-500'
                }`}
              placeholder="john@hospital.com"
              required
            />
            {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-200 mb-2">
              Password <span className="text-red-400">*</span>
            </label>
            <input
              type="password"
              name="password"
              value={password}
              onChange={handleChange}
              disabled={isLoading}
              className={`w-full px-4 py-3 rounded-lg border-2 transition-all focus:outline-none ${errors.password
                ? 'border-red-500/50 bg-red-900/20 text-white'
                : 'border-slate-600/50 bg-slate-700/30 text-white focus:border-cyan-500'
                }`}
              placeholder="Enter your password"
              required
            />
            {errors.password && <p className="text-red-400 text-sm mt-1">{errors.password}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-200 mb-3">
              Select Your Role <span className="text-red-400">*</span>
            </label>
            <div className={`grid grid-cols-2 gap-2 p-2 rounded-lg border-2 transition-all ${errors.role
              ? 'border-red-500/50 bg-red-900/20'
              : 'border-slate-600/50 bg-slate-700/30'
              }`}>
              {roles.map((r) => (
                <label
                  key={r.id}
                  className={`flex items-center gap-2 p-3 rounded-lg cursor-pointer transition-all ${role === r.id
                    ? 'bg-cyan-500/30 border-2 border-cyan-500'
                    : 'bg-slate-600/20 border-2 border-transparent hover:border-cyan-400/50'
                    }`}
                >
                  <input
                    type="radio"
                    name="role"
                    value={r.id}
                    checked={role === r.id}
                    onChange={handleChange}
                    disabled={isLoading}
                    className="w-4 h-4 accent-cyan-500 cursor-pointer"
                  />
                  <span className="text-lg">{r.icon}</span>
                  <span className="text-sm font-medium text-slate-100">{r.label}</span>
                </label>
              ))}
            </div>
            {errors.role && <p className="text-red-400 text-sm mt-1">{errors.role}</p>}
          </div>

          <div className="flex items-center justify-between pt-2">
            <label className="flex items-center">
              <input type="checkbox" className="w-4 h-4 bg-slate-700 border border-slate-600 rounded cursor-pointer accent-cyan-500" />
              <span className="ml-2 text-sm text-slate-300">Keep me signed in</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white font-semibold rounded-lg hover:from-cyan-600 hover:to-cyan-700 hover:shadow-glow transform hover:-translate-y-0.5 transition duration-200 mt-6 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Signing in...
              </>
            ) : (
              'Sign In'
            )}
          </button>

          {/* Demo Info */}
          <div className="p-3 bg-cyan-900/20 border border-cyan-700/30 rounded-lg mt-4">
            <p className="text-xs text-slate-400 mb-2">Demo credentials:</p>
            <div className="space-y-1 text-xs">
              <div>
                <code className="text-cyan-300">👤 Patient</code>
                <br />
                <code className="text-cyan-300">Email: patient@medical.com</code>
                <br />
                <code className="text-cyan-300">Password: password123</code>
              </div>
              <div className="pt-1 border-t border-cyan-500/20 mt-1">
                <code className="text-cyan-300">👨‍⚕️ Doctor</code>
                <br />
                <code className="text-cyan-300">Email: doctor@medical.com</code>
                <br />
                <code className="text-cyan-300">Password: password123</code>
              </div>
              <div className="pt-1 border-t border-cyan-500/20 mt-1">
                <code className="text-cyan-300">👥 Staff</code>
                <br />
                <code className="text-cyan-300">Email: staff@medical.com</code>
                <br />
                <code className="text-cyan-300">Password: password123</code>
              </div>
              <div className="pt-1 border-t border-cyan-500/20 mt-1">
                <code className="text-cyan-300">⚙️ Admin</code>
                <br />
                <code className="text-cyan-300">Email: admin@medical.com</code>
                <br />
                <code className="text-cyan-300">Password: password123</code>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

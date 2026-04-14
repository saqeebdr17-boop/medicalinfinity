import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../utils/userAuth';
import { validation } from '../utils/profileValidation';
import { useUser } from '../contexts/UserContext';
import logo from '../images/logo.png';

export default function Login() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('patient'); // Default role
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { initializeFromLogin } = useUser();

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
        sessionStorage.setItem('user', JSON.stringify({ username: name, email, role }));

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
        {errors.submit && (
          <div className="mb-4 p-3 bg-red-900/30 border border-red-500 text-red-200 rounded-lg text-sm">
            {errors.submit}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-200 mb-2">
              Full Name <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={name}
              onChange={handleChange}
              disabled={isLoading}
              className={`w-full px-4 py-3 rounded-lg border-2 transition-all focus:outline-none ${errors.name
                ? 'border-red-500/50 bg-red-900/20 text-white'
                : 'border-slate-600/50 bg-slate-700/30 text-white focus:border-cyan-500'
                }`}
              placeholder="Dr. John Smith"
              required
            />
            {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-200 mb-2">
              Email Address <span className="text-red-400">*</span>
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

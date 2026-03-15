import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import useAuthStore from '../../store/authStore';

export default function Login() {
  const navigate = useNavigate();
  const { login, loading, error, clearError } = useAuthStore();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);

  const handleChange = (e) => {
    clearError();
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      toast.error('Please fill all fields');
      return;
    }
    try {
      const user = await login(form);
      toast.success(`Welcome back, ${user.name}! 👋`);
      const routes = {
        patient: '/patient/dashboard',
        doctor:  '/doctor/dashboard',
        admin:   '/admin/dashboard',
        asha:    '/asha/dashboard',
      };
      navigate(routes[user.role]);
    } catch {
      toast.error(error || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* LEFT PANEL */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-green-800 to-green-600 flex-col justify-between p-12 relative overflow-hidden">
        {/* Background circles */}
        <div className="absolute top-[-80px] right-[-80px] w-72 h-72 bg-white opacity-5 rounded-full" />
        <div className="absolute bottom-[-60px] left-[-60px] w-96 h-96 bg-white opacity-5 rounded-full" />

        {/* Logo */}
        <div className="flex items-center gap-3 z-10">
          <div className="w-12 h-12 bg-yellow-400 rounded-2xl flex items-center justify-center text-2xl shadow-lg">
            🌿
          </div>
          <div>
            <h1 className="text-white text-2xl font-bold">NabhaSehat</h1>
            <p className="text-green-200 text-xs tracking-widest uppercase">Rural Telemedicine</p>
          </div>
        </div>

        {/* Center content */}
        <div className="z-10">
          <h2 className="text-white text-4xl font-bold leading-tight mb-4">
            Healthcare at<br />
            <span className="text-yellow-300">your doorstep</span>
          </h2>
          <p className="text-green-100 text-lg mb-8">
            Connecting rural Nabha with specialist doctors, bed booking, prescriptions and more — all in one place.
          </p>

          {/* Feature pills */}
          <div className="flex flex-col gap-3">
            {[
              { icon: '🎥', text: 'Video consultations with specialists' },
              { icon: '🛏️', text: 'Real-time bed availability & booking' },
              { icon: '💊', text: 'Digital prescriptions via SMS' },
              { icon: '👩‍⚕️', text: 'ASHA worker network across Nabha' },
            ].map((f, i) => (
              <div key={i} className="flex items-center gap-3 bg-white bg-opacity-10 rounded-xl px-4 py-3">
                <span className="text-xl">{f.icon}</span>
                <span className="text-white text-sm">{f.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <p className="text-green-300 text-sm z-10">
          © 2026 NabhaSehat · Nabha, Punjab
        </p>
      </div>

      {/* RIGHT PANEL */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 bg-gray-50">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <div className="w-10 h-10 bg-green-700 rounded-xl flex items-center justify-center text-xl">🌿</div>
            <h1 className="text-green-800 text-xl font-bold">NabhaSehat</h1>
          </div>

          <h2 className="text-3xl font-bold text-gray-800 mb-1">Welcome back</h2>
          <p className="text-gray-500 mb-8">Sign in to your account to continue</p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-4 text-sm flex items-center gap-2">
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">📧</span>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500 bg-white transition"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-semibold text-gray-700">Password</label>
                <Link to="/forgot-password" className="text-sm text-green-600 hover:underline">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">🔒</span>
                <input
                  type={showPass ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full pl-11 pr-12 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500 bg-white transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPass ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-700 hover:bg-green-600 disabled:bg-green-300 text-white font-semibold py-3 rounded-xl transition text-sm shadow-md"
            >
              {loading ? '⏳ Signing in...' : '→  Sign In'}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="px-4 text-sm text-gray-400">or sign in as</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Quick login buttons for demo */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              { role: 'Patient', email: 'patient@nabha.com', icon: '🧑', color: 'bg-blue-50 border-blue-200 text-blue-700' },
              { role: 'Doctor',  email: 'doctor@nabha.com',  icon: '👨‍⚕️', color: 'bg-green-50 border-green-200 text-green-700' },
              { role: 'Admin',   email: 'admin@nabha.com',   icon: '⚙️', color: 'bg-purple-50 border-purple-200 text-purple-700' },
              { role: 'ASHA',    email: 'asha@nabha.com',    icon: '👩‍⚕️', color: 'bg-yellow-50 border-yellow-200 text-yellow-700' },
            ].map((r) => (
              <button
                key={r.role}
                type="button"
                onClick={() => setForm({ email: r.email, password: 'password123' })}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl border-2 text-xs font-semibold transition hover:opacity-80 ${r.color}`}
              >
                <span>{r.icon}</span> {r.role}
              </button>
            ))}
          </div>

          <p className="text-center text-sm text-gray-500">
            Don't have an account?{' '}
            <Link to="/register" className="text-green-600 font-semibold hover:underline">
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
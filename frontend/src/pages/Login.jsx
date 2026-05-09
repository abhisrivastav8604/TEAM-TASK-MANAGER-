import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import {
  CheckSquare, Mail, Lock, User as UserIcon,
  Briefcase, ArrowRight, Zap, Shield, BarChart3
} from 'lucide-react';

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'Member' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [forgotMsg, setForgotMsg] = useState(false);
  const { login, register } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isLogin) {
        await login(formData.email, formData.password);
      } else {
        await register(formData.name, formData.email, formData.password, formData.role);
      }
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const features = [
    { icon: Zap, text: 'Instant task updates across your team' },
    { icon: Shield, text: 'Role-based access control built-in' },
    { icon: BarChart3, text: 'Real-time progress dashboards' },
  ];

  return (
    <div className="min-h-screen flex font-sans">
      {/* ── Left Panel ── */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-between p-14 overflow-hidden bg-neutral-900">
        {/* Layered gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-800 via-primary-900 to-neutral-900 z-0" />

        {/* Animated glowing blobs */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary-600 rounded-full opacity-20 blur-3xl animate-pulse z-0" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-400 rounded-full opacity-10 blur-3xl animate-pulse z-0" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-500 rounded-full opacity-10 blur-3xl animate-pulse z-0" style={{ animationDelay: '2s' }} />

        {/* Grid dot pattern overlay */}
        <div className="absolute inset-0 opacity-10 z-0"
          style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '30px 30px' }}
        />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-xl">
            <CheckSquare className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-white">TaskMaster</span>
        </div>

        {/* Hero Copy */}
        <div className="relative z-10 space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 bg-white/10 text-primary-200 text-xs font-semibold px-3 py-1.5 rounded-full border border-white/20 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse"></span>
              Trusted by 500+ teams worldwide
            </div>
            <h1 className="text-5xl font-black text-white leading-tight tracking-tight">
              Build better<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-300 to-purple-300">
                products, together.
              </span>
            </h1>
            <p className="text-lg text-primary-100 leading-relaxed max-w-sm">
              A modern workspace to streamline your team's workflow and bring focus to what truly matters.
            </p>
          </div>

          {/* Feature Pills */}
          <div className="space-y-3">
            {features.map(({ icon: Icon, text }, i) => (
              <div key={i} className="flex items-center gap-3 text-sm text-white/80">
                <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-primary-300" />
                </div>
                <span>{text}</span>
              </div>
            ))}
          </div>

          {/* Testimonial */}
          <div className="p-4 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm">
            <p className="text-sm text-white/70 italic leading-relaxed">
              "TaskMaster transformed how our team collaborates. We ship 40% faster now."
            </p>
            <div className="mt-3 flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary-400 to-purple-400 flex items-center justify-center text-xs font-bold text-white">S</div>
              <span className="text-xs text-white/60 font-medium">Sarah K. · Engineering Lead at Acme</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 flex items-center gap-4 text-xs text-white/40">
          <p>© 2026 TaskMaster Inc.</p>
          <span>·</span>
          <a href="#" className="hover:text-white/70 transition-colors">Privacy</a>
          <span>·</span>
          <a href="#" className="hover:text-white/70 transition-colors">Terms</a>
        </div>
      </div>

      {/* ── Right Panel ── */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 bg-neutral-50">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="flex lg:hidden items-center gap-2 mb-10 justify-center">
            <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center shadow-md">
              <CheckSquare className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-neutral-900">TaskMaster</span>
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-3xl shadow-xl border border-neutral-100 p-8 sm:p-10">
            <div className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
                {isLogin ? 'Welcome back 👋' : 'Get started free'}
              </h2>
              <p className="mt-2 text-sm text-neutral-500">
                {isLogin ? 'Enter your credentials to access your workspace.' : 'Create your account in seconds.'}
              </p>
            </div>

            {/* Error Alert */}
            {error && (
              <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-600 text-sm border border-red-100 font-medium flex items-start gap-2">
                <span className="mt-0.5">⚠️</span>
                <span>{error}</span>
              </div>
            )}

            <form className="space-y-5" onSubmit={handleSubmit}>
              {!isLogin && (
                <InputField
                  label="Full Name"
                  icon={<UserIcon className="w-4 h-4" />}
                  type="text"
                  placeholder="Alex Johnson"
                  value={formData.name}
                  onChange={(v) => setFormData({ ...formData, name: v })}
                  required
                />
              )}

              <InputField
                label="Email Address"
                icon={<Mail className="w-4 h-4" />}
                type="email"
                placeholder="you@company.com"
                value={formData.email}
                onChange={(v) => setFormData({ ...formData, email: v })}
                required
              />

              <InputField
                label="Password"
                icon={<Lock className="w-4 h-4" />}
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={(v) => setFormData({ ...formData, password: v })}
                required
              />

              {!isLogin && (
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-neutral-700">Account Role</label>
                  <div className="grid grid-cols-2 gap-3">
                    {['Member', 'Admin'].map((role) => (
                      <button
                        key={role}
                        type="button"
                        onClick={() => setFormData({ ...formData, role })}
                        className={`flex items-center gap-2 px-4 py-3 rounded-xl border-2 text-sm font-semibold transition-all ${
                          formData.role === role
                            ? 'border-primary-600 bg-primary-50 text-primary-700'
                            : 'border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300'
                        }`}
                      >
                        {role === 'Admin' ? <Shield className="w-4 h-4" /> : <UserIcon className="w-4 h-4" />}
                        {role === 'Admin' ? 'Workspace Admin' : 'Team Member'}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {isLogin && (
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded border-neutral-300 text-primary-600 cursor-pointer"
                    />
                    <span className="text-sm text-neutral-600 font-medium">Remember me</span>
                  </label>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => { setForgotMsg(true); setTimeout(() => setForgotMsg(false), 3000); }}
                      className="text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors focus:outline-none"
                    >
                      Forgot password?
                    </button>
                    {forgotMsg && (
                      <div className="absolute right-0 top-7 bg-neutral-800 text-white text-xs font-medium px-3 py-2 rounded-lg shadow-lg whitespace-nowrap z-10">
                        📧 Contact your Admin to reset your password.
                      </div>
                    )}
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-primary-600 hover:bg-primary-700 active:scale-[0.98] text-white text-sm font-bold rounded-xl shadow-lg shadow-primary-500/30 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
                    </svg>
                    Processing...
                  </span>
                ) : (
                  <>
                    {isLogin ? 'Sign In to Workspace' : 'Create Free Account'}
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-neutral-500">
              {isLogin ? "Don't have an account? " : 'Already have an account? '}
              <button
                onClick={() => { setIsLogin(!isLogin); setError(''); }}
                className="font-bold text-primary-600 hover:text-primary-700 transition-colors focus:outline-none"
              >
                {isLogin ? 'Sign up for free →' : 'Sign in →'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InputField({ label, icon, type, placeholder, value, onChange, required }) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-semibold text-neutral-700">{label}</label>
      <div className="relative group">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-neutral-400 group-focus-within:text-primary-500 transition-colors">
          {icon}
        </div>
        <input
          type={type}
          required={required}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="block w-full pl-10 pr-4 py-2.5 bg-neutral-50 border border-neutral-200 text-neutral-900 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all text-sm outline-none placeholder:text-neutral-400"
        />
      </div>
    </div>
  );
}

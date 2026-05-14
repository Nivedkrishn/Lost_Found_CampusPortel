import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext.jsx';

const LoginPage = () => {
  const { login } = useContext(AuthContext);
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await login(form);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to sign in');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900/95 p-10 shadow-2xl shadow-slate-950/50">
        <h1 className="text-3xl font-semibold text-white">Welcome back</h1>
        <p className="mt-2 text-slate-400">Sign in to access your lost & found dashboard.</p>
        {error && <div className="mt-4 rounded-xl bg-red-600/20 px-4 py-3 text-sm text-red-200">{error}</div>}
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <label className="block text-slate-200">
            Email
            <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} type="email" required className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-sky-500" />
          </label>
          <label className="block text-slate-200">
            Password
            <input value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} type="password" required className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-sky-500" />
          </label>
          <button type="submit" className="w-full rounded-2xl bg-sky-500 px-5 py-3 text-white hover:bg-sky-400">Login</button>
        </form>
        <p className="mt-6 text-center text-slate-400">New to the portal? <Link to="/register" className="text-sky-400 hover:underline">Create an account</Link></p>
      </div>
    </div>
  );
};

export default LoginPage;

import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="min-h-screen bg-slate-950 px-6 py-20 text-slate-100">
    <div className="mx-auto max-w-3xl rounded-3xl border border-slate-800 bg-slate-900/90 p-10 text-center">
      <h1 className="text-6xl font-semibold">404</h1>
      <p className="mt-4 text-xl text-slate-300">Page not found. Explore the portal dashboard instead.</p>
      <Link to="/dashboard" className="mt-8 inline-block rounded-2xl bg-sky-500 px-6 py-3 text-white hover:bg-sky-400">Go to dashboard</Link>
    </div>
  </div>
);

export default NotFound;

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const LandingPage = () => (
  <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white px-6 py-12">
    <div className="mx-auto max-w-6xl">
      <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="grid gap-10 lg:grid-cols-[1.2fr,0.8fr] items-center">
        <div>
          <p className="mb-4 uppercase tracking-[0.35em] text-sky-300">Campus lost & found</p>
          <h1 className="text-5xl font-semibold leading-tight">Recover more items with a trusted campus portal.</h1>
          <p className="mt-6 max-w-xl text-slate-300">Report lost or found items, search by keyword or location, and chat in real time when a match is found.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/register" className="rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 hover:bg-sky-400">Create account</Link>
            <Link to="/login" className="rounded-full border border-slate-600 px-6 py-3 text-sm text-slate-100 hover:border-slate-400">Login</Link>
          </div>
        </div>
        <div className="rounded-3xl border border-slate-700 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/40">
          <h2 className="text-xl font-semibold mb-4">Campus Portal Highlights</h2>
          <ul className="space-y-3 text-slate-300">
            <li>• Post lost/found items with images.</li>
            <li>• Search using category, date, and campus location.</li>
            <li>• Secure JWT auth with role-based access.</li>
            <li>• Admin verification workflow and chat notifications.</li>
          </ul>
        </div>
      </motion.section>
    </div>
  </main>
);

export default LandingPage;

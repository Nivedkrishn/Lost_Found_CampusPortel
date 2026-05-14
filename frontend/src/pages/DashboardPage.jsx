import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AuthContext } from '../contexts/AuthContext.jsx';
import Navbar from '../components/layout/Navbar.jsx';

const DashboardPage = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <div className="px-6 py-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-slate-800 bg-slate-900/90 p-8 shadow-xl shadow-slate-950/30 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-sky-300">Campus Portal</p>
              <h1 className="mt-3 text-4xl font-semibold">Hello, {user?.name}</h1>
              <p className="mt-2 text-slate-400">Manage lost items, found reports and stay connected with campus matching requests.</p>
            </div>
            <button onClick={logout} className="rounded-2xl bg-slate-700 px-5 py-3 text-sm text-slate-100 hover:bg-slate-600">Logout</button>
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            <Link to="/create-lost" className="rounded-3xl border border-sky-500 bg-sky-500/10 p-8 transition hover:-translate-y-1 hover:bg-sky-500/20">
              <h2 className="text-2xl font-semibold text-white">Report Lost Item</h2>
              <p className="mt-3 text-slate-400">Create a new lost item report with details and image.</p>
            </Link>
            <Link to="/create-found" className="rounded-3xl border border-sky-500 bg-sky-500/10 p-8 transition hover:-translate-y-1 hover:bg-sky-500/20">
              <h2 className="text-2xl font-semibold text-white">Report Found Item</h2>
              <p className="mt-3 text-slate-400">Create a new found item report with details and image.</p>
            </Link>
            {[
              { title: 'Lost items', description: 'Browse campus lost reports', link: '/lost' },
              { title: 'Found items', description: 'View found items and claims', link: '/found' },
              { title: 'Chat', description: 'Chat with claim owners', link: '/chat' },
              { title: 'Profile', description: 'Update your account details', link: '/profile' },
              { title: 'Admin panel', description: 'Admin tools and verification', link: '/admin' }
            ].map((card) => (
              <Link key={card.title} to={card.link} className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 transition hover:-translate-y-1 hover:border-sky-500 hover:bg-slate-800">
                <h2 className="text-2xl font-semibold text-white">{card.title}</h2>
                <p className="mt-3 text-slate-400">{card.description}</p>
              </Link>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;


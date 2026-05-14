import { useEffect, useState } from 'react';
import api from '../services/api.js';

const AdminPanelPage = () => {
  const [reports, setReports] = useState({ lostItems: [], foundItems: [] });
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get('/admin/reports').then((res) => setReports(res.data)).catch(console.error);
    api.get('/admin/stats').then((res) => setStats(res.data)).catch(console.error);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8">
          <h1 className="text-3xl font-semibold">Admin dashboard</h1>
          <p className="mt-2 text-slate-400">Review reports, verify posts, and manage suspicious activity.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {stats ? [
              { label: 'Users', value: stats.users },
              { label: 'Lost items', value: stats.lostItems },
              { label: 'Found items', value: stats.foundItems }
            ].map((card) => (
              <div key={card.label} className="rounded-3xl bg-slate-950 p-5 text-center">
                <p className="text-2xl font-semibold text-white">{card.value}</p>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-500">{card.label}</p>
              </div>
            )) : <p className="text-slate-400">Loading stats...</p>}
          </div>
        </div>
        <div className="grid gap-6 xl:grid-cols-2">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8">
            <h2 className="text-2xl font-semibold">Lost Item Reports</h2>
            <div className="mt-4 space-y-4">
              {reports.lostItems.length ? reports.lostItems.map((item) => (
                <div key={item._id} className="rounded-3xl border border-slate-700 bg-slate-950 p-5">
                  <p className="font-semibold text-white">{item.title}</p>
                  <p className="mt-2 text-slate-400">{item.owner?.name || 'Unknown'} • {item.location}</p>
                </div>
              )) : <p className="text-slate-400">No lost item reports.</p>}
            </div>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8">
            <h2 className="text-2xl font-semibold">Found Item Reports</h2>
            <div className="mt-4 space-y-4">
              {reports.foundItems.length ? reports.foundItems.map((item) => (
                <div key={item._id} className="rounded-3xl border border-slate-700 bg-slate-950 p-5">
                  <p className="font-semibold text-white">{item.title}</p>
                  <p className="mt-2 text-slate-400">{item.owner?.name || 'Unknown'} • {item.location}</p>
                </div>
              )) : <p className="text-slate-400">No found item reports.</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanelPage;

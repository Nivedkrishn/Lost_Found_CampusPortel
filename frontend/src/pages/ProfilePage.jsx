import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext.jsx';

const ProfilePage = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">
      <div className="mx-auto max-w-4xl rounded-3xl border border-slate-800 bg-slate-900/90 p-10 shadow-xl shadow-slate-950/20">
        <h1 className="text-3xl font-semibold">Profile</h1>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="rounded-3xl bg-slate-950 p-6">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Name</p>
            <p className="mt-3 text-xl text-white">{user?.name}</p>
          </div>
          <div className="rounded-3xl bg-slate-950 p-6">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Email</p>
            <p className="mt-3 text-xl text-white">{user?.email}</p>
          </div>
          <div className="rounded-3xl bg-slate-950 p-6">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Role</p>
            <p className="mt-3 text-xl text-white">{user?.role}</p>
          </div>
          <div className="rounded-3xl bg-slate-950 p-6">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Help</p>
            <p className="mt-3 text-slate-400">Update your details and manage your lost/found reports from the dashboard.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;

import { useEffect, useState, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api.js';
import { AuthContext } from '../contexts/AuthContext.jsx';
import Navbar from '../components/layout/Navbar.jsx';

const ItemDetailsPage = () => {
  const { id, type } = useParams();
  const { user } = useContext(AuthContext);
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showClaimForm, setShowClaimForm] = useState(false);
  const [claimForm, setClaimForm] = useState({ answers: ['', '', ''] });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api.get(`/items/${type}/${id}`).then((response) => setItem(response.data.item)).catch(console.error).finally(() => setLoading(false));
  }, [id, type]);

  const handleClaimSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/claims', { itemId: id, answers: claimForm.answers });
      setShowClaimForm(false);
      alert('Claim submitted successfully!');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to submit claim');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <div className="px-6 py-10">
        <div className="mx-auto max-w-5xl">
          <Link to={type === 'found' ? '/found' : '/lost'} className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/90 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800">Back</Link>
          {loading ? (
            <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-10 text-slate-400">Loading details...</div>
          ) : item ? (
            <div className="rounded-3xl border border-slate-800 bg-slate-900/90 overflow-hidden shadow-xl shadow-slate-950/30">
              <img src={item.image} alt={item.title} className="h-96 w-full object-cover" />
              <div className="p-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h1 className="text-4xl font-semibold text-white">{item.title}</h1>
                  <span className="rounded-full bg-sky-600/20 px-4 py-2 text-sm text-sky-200">{type === 'found' ? 'Found' : 'Lost'}</span>
                </div>
                <p className="mt-4 text-slate-300">{item.description || item.notes || 'No details provided yet.'}</p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-slate-950 p-5">
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Category</p>
                    <p className="mt-2 text-lg text-white">{item.category}</p>
                  </div>
                  <div className="rounded-3xl bg-slate-950 p-5">
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Location</p>
                    <p className="mt-2 text-lg text-white">{item.location}</p>
                  </div>
                </div>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-slate-950 p-5">
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Reported by</p>
                    <p className="mt-2 text-lg text-white">{item.owner?.name || 'Campus member'}</p>
                  </div>
                  <div className="rounded-3xl bg-slate-950 p-5">
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Contact</p>
                    <p className="mt-2 text-lg text-white">{item.contact || 'Hidden until match'}</p>
                  </div>
                </div>
                {type === 'found' && user && item.owner._id !== user._id && (
                  <div className="mt-8">
                    <button onClick={() => setShowClaimForm(true)} className="rounded-2xl bg-green-500 px-6 py-3 text-white hover:bg-green-400">Claim This Item</button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-10 text-slate-400">Item not found.</div>
          )}
        </div>
      </div>
      {showClaimForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-3xl p-8 max-w-md w-full">
            <h2 className="text-2xl font-semibold mb-4">Claim This Item</h2>
            <p className="text-slate-400 mb-6">Answer these questions to verify ownership:</p>
            <form onSubmit={handleClaimSubmit}>
              <div className="space-y-4">
                <input value={claimForm.answers[0]} onChange={(e) => setClaimForm({ ...claimForm, answers: [e.target.value, claimForm.answers[1], claimForm.answers[2]] })} placeholder="Question 1: Describe the item in detail" className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100" required />
                <input value={claimForm.answers[1]} onChange={(e) => setClaimForm({ ...claimForm, answers: [claimForm.answers[0], e.target.value, claimForm.answers[2]] })} placeholder="Question 2: When did you lose it?" className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100" required />
                <input value={claimForm.answers[2]} onChange={(e) => setClaimForm({ ...claimForm, answers: [claimForm.answers[0], claimForm.answers[1], e.target.value] })} placeholder="Question 3: Any unique identifiers?" className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100" required />
              </div>
              <div className="mt-6 flex gap-4">
                <button type="button" onClick={() => setShowClaimForm(false)} className="flex-1 rounded-lg border border-slate-700 px-4 py-3 text-slate-300 hover:bg-slate-800">Cancel</button>
                <button type="submit" disabled={submitting} className="flex-1 rounded-lg bg-green-500 px-4 py-3 text-white hover:bg-green-400 disabled:opacity-50">{submitting ? 'Submitting...' : 'Submit Claim'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ItemDetailsPage;

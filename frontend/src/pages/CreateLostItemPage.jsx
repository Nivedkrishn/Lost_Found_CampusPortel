import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api.js';
import { AuthContext } from '../contexts/AuthContext.jsx';
import Navbar from '../components/layout/Navbar.jsx';

const CreateLostItemPage = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    category: '',
    description: '',
    location: '',
    dateLost: '',
    reward: '',
    color: '',
    brand: '',
    tags: '',
    contact: ''
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { ...form, image, tags: form.tags.split(',').map(t => t.trim()) };
      await api.post('/items/lost', payload);
      navigate('/lost');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create report');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <div className="px-6 py-10">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-3xl font-semibold mb-8">Report Lost Item</h1>
          {error && <div className="mb-6 rounded-xl bg-red-600/20 px-4 py-3 text-sm text-red-200">{error}</div>}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Item Image</label>
              <input type="file" accept="image/*" onChange={handleImageChange} className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100" required />
              {image && <img src={image} alt="Preview" className="mt-4 h-32 w-32 object-cover rounded-lg" />}
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Item Title" className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100" required />
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100" required>
                <option value="">Select Category</option>
                <option value="Electronics">Electronics</option>
                <option value="Clothing">Clothing</option>
                <option value="Accessories">Accessories</option>
                <option value="Books">Books</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Description" rows={3} className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100" />
            <div className="grid gap-4 md:grid-cols-2">
              <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Location Lost" className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100" required />
              <input type="date" value={form.dateLost} onChange={(e) => setForm({ ...form, dateLost: e.target.value })} className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100" required />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <input value={form.reward} onChange={(e) => setForm({ ...form, reward: e.target.value })} placeholder="Reward (optional)" className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100" />
              <input value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} placeholder="Contact Info" className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100" />
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <input value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} placeholder="Color" className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100" />
              <input value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} placeholder="Brand" className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100" />
              <input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} placeholder="Tags (comma separated)" className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100" />
            </div>
            <button type="submit" disabled={loading} className="w-full rounded-lg bg-sky-500 px-5 py-3 text-white hover:bg-sky-400 disabled:opacity-50">
              {loading ? 'Creating...' : 'Report Lost Item'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateLostItemPage;

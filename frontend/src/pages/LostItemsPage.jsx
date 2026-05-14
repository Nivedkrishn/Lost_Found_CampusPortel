import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api.js';
import Navbar from '../components/layout/Navbar.jsx';

const LostItemsPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ category: '', keyword: '', location: '', status: '', sort: 'newest' });

  useEffect(() => {
    fetchItems();
  }, [filters]);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ type: 'lost', ...filters });
      const response = await api.get(`/items?${params}`);
      setItems(response.data.items);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <div className="px-6 py-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex flex-col gap-4 rounded-3xl border border-slate-800 bg-slate-900/90 p-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-semibold">Lost Items</h1>
              <p className="mt-2 text-slate-400">Browse current missing item reports from your campus.</p>
            </div>
            <Link to="/create-lost" className="rounded-2xl bg-sky-500 px-5 py-3 text-sm text-slate-950 hover:bg-sky-400">Report Lost Item</Link>
          </div>
          <div className="mb-6 rounded-3xl border border-slate-800 bg-slate-900/90 p-6">
            <h2 className="text-xl font-semibold mb-4">Search & Filter</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <input name="keyword" value={filters.keyword} onChange={handleFilterChange} placeholder="Search keywords..." className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100" />
              <select name="category" value={filters.category} onChange={handleFilterChange} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100">
                <option value="">All Categories</option>
                <option value="Electronics">Electronics</option>
                <option value="Clothing">Clothing</option>
                <option value="Accessories">Accessories</option>
                <option value="Books">Books</option>
                <option value="Other">Other</option>
              </select>
              <input name="location" value={filters.location} onChange={handleFilterChange} placeholder="Location..." className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100" />
              <select name="sort" value={filters.sort} onChange={handleFilterChange} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100">
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>
          </div>
          {loading ? (
            <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 text-slate-400">Loading lost items...</div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {items.length ? items.map((item) => (
                <Link key={item._id} to={`/item/lost/${item._id}`} className="group rounded-3xl border border-slate-800 bg-slate-900/90 overflow-hidden transition hover:-translate-y-1 hover:border-sky-500">
                  <img src={item.image} alt={item.title} className="h-48 w-full object-cover" />
                  <div className="p-5">
                    <h2 className="text-xl font-semibold text-white">{item.title}</h2>
                    <p className="mt-2 text-slate-400 truncate">{item.description || 'No description provided.'}</p>
                    <p className="mt-4 text-sm text-slate-500">Location: {item.location}</p>
                  </div>
                </Link>
              )) : (
                <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 text-slate-400">No lost item reports found.</div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LostItemsPage;

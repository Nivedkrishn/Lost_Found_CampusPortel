import { useEffect, useState, useContext } from 'react';
import api from '../services/api.js';
import { AuthContext } from '../contexts/AuthContext.jsx';
import Navbar from '../components/layout/Navbar.jsx';

const NotificationsPage = () => {
  const { user } = useContext(AuthContext);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const response = await api.get('/notifications');
      setNotifications(response.data.notifications);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (id) => {
    try {
      await api.patch(`/notifications/${id}/read`);
      setNotifications(notifications.map(n => n._id === id ? { ...n, read: true } : n));
    } catch (error) {
      console.error(error);
    }
  };

  const markAllAsRead = async () => {
    try {
      await api.patch('/notifications/read-all');
      setNotifications(notifications.map(n => ({ ...n, read: true })));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <div className="px-6 py-10">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 flex items-center justify-between">
            <h1 className="text-3xl font-semibold">Notifications</h1>
            {notifications.some(n => !n.read) && (
              <button onClick={markAllAsRead} className="rounded-2xl bg-sky-500 px-4 py-2 text-sm text-slate-950 hover:bg-sky-400">Mark All Read</button>
            )}
          </div>
          {loading ? (
            <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 text-slate-400">Loading notifications...</div>
          ) : notifications.length ? (
            <div className="space-y-4">
              {notifications.map((notification) => (
                <div key={notification._id} className={`rounded-3xl border p-6 ${notification.read ? 'border-slate-800 bg-slate-900/90' : 'border-sky-500 bg-sky-500/10'}`}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white">{notification.title}</h3>
                      <p className="mt-2 text-slate-300">{notification.message}</p>
                      <p className="mt-4 text-sm text-slate-500">{new Date(notification.createdAt).toLocaleString()}</p>
                    </div>
                    {!notification.read && (
                      <button onClick={() => markAsRead(notification._id)} className="ml-4 rounded-lg bg-sky-500 px-3 py-1 text-sm text-slate-950 hover:bg-sky-400">Mark Read</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 text-slate-400">No notifications yet.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationsPage;
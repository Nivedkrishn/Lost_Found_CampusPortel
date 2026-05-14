import { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext.jsx';
import api from '../../services/api.js';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (user) {
      fetchUnreadCount();
    }
  }, [user]);

  const fetchUnreadCount = async () => {
    try {
      const response = await api.get('/notifications/unread-count');
      setUnreadCount(response.data.count);
    } catch (error) {
      console.error(error);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-slate-900 border-b border-slate-800 px-6 py-4">
      <div className="mx-auto max-w-6xl flex items-center justify-between">
        <Link to="/" className="text-xl font-semibold text-white">Campus Portal</Link>
        <div className="flex items-center gap-6">
          {user ? (
            <>
              <Link to="/dashboard" className="text-slate-300 hover:text-white">Dashboard</Link>
              <Link to="/lost" className="text-slate-300 hover:text-white">Lost Items</Link>
              <Link to="/found" className="text-slate-300 hover:text-white">Found Items</Link>
              <Link to="/chat" className="text-slate-300 hover:text-white">Chat</Link>
              <Link to="/notifications" className="relative text-slate-300 hover:text-white">
                Notifications
                {unreadCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{unreadCount}</span>
                )}
              </Link>
              {user.role === 'admin' && <Link to="/admin" className="text-slate-300 hover:text-white">Admin</Link>}
              <button onClick={handleLogout} className="text-slate-300 hover:text-white">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-slate-300 hover:text-white">Login</Link>
              <Link to="/register" className="text-slate-300 hover:text-white">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import LandingPage from './pages/LandingPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import LostItemsPage from './pages/LostItemsPage.jsx';
import FoundItemsPage from './pages/FoundItemsPage.jsx';
import ItemDetailsPage from './pages/ItemDetailsPage.jsx';
import ChatPage from './pages/ChatPage.jsx';
import AdminPanelPage from './pages/AdminPanelPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import CreateLostItemPage from './pages/CreateLostItemPage.jsx';
import CreateFoundItemPage from './pages/CreateFoundItemPage.jsx';
import NotificationsPage from './pages/NotificationsPage.jsx';
import NotFound from './pages/NotFound.jsx';
import { AuthProvider } from './contexts/AuthContext.jsx';
import ProtectedRoute from './components/layout/ProtectedRoute.jsx';
import AdminRoute from './components/layout/AdminRoute.jsx';

function App() {
  return (
    <Router>
      <AuthProvider>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/lost" element={<ProtectedRoute><LostItemsPage /></ProtectedRoute>} />
            <Route path="/found" element={<ProtectedRoute><FoundItemsPage /></ProtectedRoute>} />
            <Route path="/item/:type/:id" element={<ProtectedRoute><ItemDetailsPage /></ProtectedRoute>} />
            <Route path="/chat" element={<ProtectedRoute><ChatPage /></ProtectedRoute>} />
            <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
            <Route path="/admin" element={<AdminRoute><AdminPanelPage /></AdminRoute>} />
            <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
            <Route path="/create-lost" element={<ProtectedRoute><CreateLostItemPage /></ProtectedRoute>} />
            <Route path="/create-found" element={<ProtectedRoute><CreateFoundItemPage /></ProtectedRoute>} />
            <Route path="/notifications" element={<ProtectedRoute><NotificationsPage /></ProtectedRoute>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </AuthProvider>
    </Router>
  );
}

export default App;

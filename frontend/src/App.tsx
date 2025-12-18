import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import ruRU from 'antd/locale/ru_RU';
import { AuthProvider } from './contexts/AuthContext';
import Layout from './components/layout/Layout';
import HomePage from './components/pages/HomePage';
import ServicesPage from './components/pages/ServicesPage';
import PortfolioPage from './components/pages/PortfolioPage';
import AboutPage from './components/pages/AboutPage';
import ContactsPage from './components/pages/ContactsPage';
import ApplicationPage from './components/pages/ApplicationPage';
import LoginPage from './components/pages/LoginPage';
import RegisterPage from './components/pages/RegisterPage';
import Dashboard from './components/admin/Dashboard';
import ApplicationsAdmin from './components/admin/ApplicationsAdmin';
import ServicesAdmin from './components/admin/ServicesAdmin';
import PortfolioAdmin from './components/admin/PortfolioAdmin';
import UsersAdmin from './components/admin/UsersAdmin';
import ProfilePage from './components/pages/ProfilePage';




const App: React.FC = () => {
  return (
    <ConfigProvider locale={ruRU}>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="services" element={<ServicesPage />} />
              <Route path="portfolio" element={<PortfolioPage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="contacts" element={<ContactsPage />} />
              <Route path="application" element={<ApplicationPage />} />
              <Route path="login" element={<LoginPage />} />
              <Route path="register" element={<RegisterPage />} />
              <Route path="profile" element={<ProfilePage />} />
              
              {/* Admin Routes */}
              <Route path="admin">
                <Route index element={<Dashboard />} />
                <Route path="applications" element={<ApplicationsAdmin />} />
                <Route path="services" element={<ServicesAdmin />} />
                <Route path="portfolio" element={<PortfolioAdmin />} />
                <Route path="users" element={<UsersAdmin />} />
              </Route>
            </Route>
          </Routes>
        </Router>
      </AuthProvider>
    </ConfigProvider>
  );
};

export default App;
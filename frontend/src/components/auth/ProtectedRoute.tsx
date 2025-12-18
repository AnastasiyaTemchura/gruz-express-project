import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Spin } from 'antd';

// Пропсы для ProtectedRoute
interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'admin' | 'manager' | 'client';
  redirectTo?: string;
}

// Компонент, который проверяет авторизацию перед показом содержимого
const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children, 
  requiredRole,
  redirectTo = '/login'
}) => {
  const { isAuthenticated, user, isLoading } = useAuth();

  // Показываем загрузку, если проверяем авторизацию
  if (isLoading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '50vh' 
      }}>
        <Spin size="large" tip="Проверка авторизации..." />
      </div>
    );
  }

  // Если пользователь не авторизован - перенаправляем на страницу входа
  if (!isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  // Если требуется определенная роль, проверяем её
  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  // Если все проверки пройдены - показываем содержимое
  return <>{children}</>;
};

export default ProtectedRoute;
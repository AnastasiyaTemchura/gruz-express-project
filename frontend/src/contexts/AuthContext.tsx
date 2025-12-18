import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';

// Типы для пользователя
export interface User {
  email: string;
  role: 'admin' | 'manager' | 'client';
  name?: string;
  phone?: string;
}

// Типы для контекста аутентификации
interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Создаем контекст с начальным значением undefined
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Провайдер контекста - оборачивает всё приложение
export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // При загрузке приложения проверяем, есть ли сохраненная сессия
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        localStorage.removeItem('user');
      }
    }
    setIsLoading(false);
  }, []);

  // Функция входа в систему
  const login = async (email: string, password: string): Promise<{ success: boolean; message: string }> => {
    // Тестовые пользователи (в реальном приложении здесь запрос к API)
    const testUsers = [
      { 
        email: 'admin@gruzexpress.ru', 
        password: 'Admin123!', 
        role: 'admin' as const, 
        name: 'Администратор',
        phone: '+7 (999) 111-11-11'
      },
      { 
        email: 'manager@gruzexpress.ru', 
        password: 'Manager123!', 
        role: 'manager' as const, 
        name: 'Менеджер',
        phone: '+7 (999) 222-22-22'
      },
      { 
        email: 'client@test.ru', 
        password: 'Client123!', 
        role: 'client' as const, 
        name: 'Клиент',
        phone: '+7 (999) 333-33-33'
      },
    ];

    // Добавляем вариант без "!" для админа (если введен неверный пароль)
    const testUsersAlt = [
      ...testUsers,
      { 
        email: 'admin@gruzexpress.ru', 
        password: 'Admin123', 
        role: 'admin' as const, 
        name: 'Администратор',
        phone: '+7 (999) 111-11-11'
      },
    ];

    // Ищем пользователя по email и паролю
    const foundUser = testUsersAlt.find(u => 
      u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (foundUser) {
      const userData: User = {
        email: foundUser.email,
        role: foundUser.role,
        name: foundUser.name,
        phone: foundUser.phone
      };
      
      // Сохраняем пользователя в состоянии и localStorage
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('token', 'fake-jwt-token-' + Date.now());
      
      return { success: true, message: 'Вход выполнен успешно!' };
    }
    
    return { 
      success: false, 
      message: 'Неверный email или пароль. Проверьте тестовые данные ниже.' 
    };
  };

  // Функция выхода из системы
  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  // Значения, которые будут доступны через контекст
  const contextValue: AuthContextType = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
    isLoading
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

// Хук для удобного использования контекста
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
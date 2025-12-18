import React from 'react';
import { Layout as AntLayout, Menu, Button, Avatar, Dropdown, Space, MenuProps } from 'antd';
import { 
  HomeOutlined, 
  AppstoreOutlined, 
  PictureOutlined, 
  InfoCircleOutlined, 
  ContactsOutlined, 
  UserOutlined,
  DashboardOutlined,
  LogoutOutlined,
  LoginOutlined 
} from '@ant-design/icons';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const { Header, Content, Footer } = AntLayout;

// Типы для элементов меню
type MenuItem = Required<MenuProps>['items'][number];

// Главный макет приложения с навигацией
const Layout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, isAuthenticated } = useAuth();

  // Пункты меню для пользователя (выпадающий список)
  const userMenuItems: MenuItem[] = [
    { 
      key: 'profile', 
      icon: <UserOutlined />, 
      label: 'Профиль', 
      onClick: () => navigate('/profile') 
    },
    user && (user.role === 'admin' || user.role === 'manager') 
      ? { 
          key: 'admin', 
          icon: <DashboardOutlined />, 
          label: 'Админ-панель', 
          onClick: () => navigate('/admin')
        }
      : null,
    { type: 'divider' },
    { 
      key: 'logout', 
      icon: <LogoutOutlined />, 
      label: 'Выйти', 
      onClick: logout 
    },
  ].filter(Boolean) as MenuItem[]; // Удаляем null элементы

  // Основные пункты меню навигации
  const menuItems: MenuItem[] = [
    { 
      key: '/', 
      icon: <HomeOutlined />, 
      label: <Link to="/">Главная</Link> 
    },
    { 
      key: '/services', 
      icon: <AppstoreOutlined />, 
      label: <Link to="/services">Услуги</Link> 
    },
    { 
      key: '/portfolio', 
      icon: <PictureOutlined />, 
      label: <Link to="/portfolio">Наши работы</Link> 
    },
    { 
      key: '/about', 
      icon: <InfoCircleOutlined />, 
      label: <Link to="/about">О нас</Link> 
    },
    { 
      key: '/contacts', 
      icon: <ContactsOutlined />, 
      label: <Link to="/contacts">Контакты</Link> 
    },
    {
      key: '/application',
      label: 'Оставить заявку',
      onClick: () => navigate('/application'),
      style: { 
        background: '#1890ff', 
        color: 'white',
        marginLeft: '20px'
      }
    },
  ];

  // Получаем текст роли для отображения
  const getRoleText = (role?: string) => {
    switch (role) {
      case 'admin': return ' 👑';
      case 'manager': return ' 👨‍💼';
      case 'client': return ' 👤';
      default: return '';
    }
  };

  return (
    <AntLayout style={{ minHeight: '100vh' }}>
      {/* Шапка сайта с навигацией */}
      <Header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {/* Логотип */}
          <div style={{ color: 'white', fontSize: '20px', fontWeight: 'bold', marginRight: '40px' }}>
            <Link to="/" style={{ color: 'white' }}>Грузоперевозки</Link>
          </div>
          
          {/* Основное меню */}
          <Menu
            theme="dark"
            mode="horizontal"
            selectedKeys={[location.pathname]}
            items={menuItems}
            style={{ flex: 1 }}
          />
        </div>

        {/* Блок пользователя / кнопка входа */}
        <Space>
          {isAuthenticated && user ? (
            <Dropdown 
              menu={{ items: userMenuItems }} 
              placement="bottomRight"
              trigger={['click']}
            >
              <Space style={{ color: 'white', cursor: 'pointer' }}>
                <Avatar icon={<UserOutlined />} />
                <span>
                  {user.name || user.email}
                  {getRoleText(user.role)}
                </span>
              </Space>
            </Dropdown>
          ) : (
            <Button 
              type="primary" 
              icon={<LoginOutlined />}
              onClick={() => navigate('/login')}
            >
              Войти
            </Button>
          )}
        </Space>
      </Header>
      
      {/* Основное содержимое страницы */}
      <Content style={{ padding: '0 50px', marginTop: 20 }}>
        <div style={{ background: '#fff', padding: 24, minHeight: 280 }}>
          <Outlet /> {/* Здесь будут отображаться страницы */}
        </div>
      </Content>
      
      {/* Подвал сайта */}
      <Footer style={{ textAlign: 'center' }}>
        ©2024 Компания "Грузоперевозки". Все права защищены.
      </Footer>
    </AntLayout>
  );
};

export default Layout;
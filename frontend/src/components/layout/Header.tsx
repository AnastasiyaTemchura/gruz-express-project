import React from 'react';
import { Layout, Menu, Button, Dropdown, Avatar } from 'antd';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  HomeOutlined,
  ToolOutlined,
  PictureOutlined,
  InfoCircleOutlined,
  ContactsOutlined,
  FormOutlined,
  UserOutlined,
  DashboardOutlined,
  LogoutOutlined,
  LoginOutlined,
  UserAddOutlined,
} from '@ant-design/icons';
import { useAuth } from '../../contexts/AuthContext';

const { Header: AntHeader } = Layout;

const AppHeader: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { key: '/', icon: <HomeOutlined />, label: 'Главная' },
    { key: '/services', icon: <ToolOutlined />, label: 'Услуги' },
    { key: '/portfolio', icon: <PictureOutlined />, label: 'Наши работы' },
    { key: '/about', icon: <InfoCircleOutlined />, label: 'О компании' },
    { key: '/contacts', icon: <ContactsOutlined />, label: 'Контакты' },
    { key: '/application', icon: <FormOutlined />, label: 'Оформить заявку' },
  ];

  const userMenuItems = user
    ? [
        {
          key: 'profile',
          label: 'Профиль',
          icon: <UserOutlined />,
          onClick: () => navigate('/profile'),
        },
        ...(user.role === 'admin' || user.role === 'manager'
          ? [
              {
                key: 'admin',
                label: 'Админ панель',
                icon: <DashboardOutlined />,
                onClick: () => navigate('/admin'),
              },
            ]
          : []),
        {
          type: 'divider' as const,
        },
        {
          key: 'logout',
          label: 'Выйти',
          icon: <LogoutOutlined />,
          onClick: logout,
        },
      ]
    : [
        {
          key: 'login',
          label: 'Войти',
          icon: <LoginOutlined />,
          onClick: () => navigate('/login'),
        },
        {
          key: 'register',
          label: 'Регистрация',
          icon: <UserAddOutlined />,
          onClick: () => navigate('/register'),
        },
      ];

  return (
    <AntHeader style={{ display: 'flex', alignItems: 'center' }}>
      <div className="logo" style={{ marginRight: '40px' }}>
        <Link to="/" style={{ color: 'white', fontSize: '20px', fontWeight: 'bold' }}>
          ГрузЭкспресс
        </Link>
      </div>

      <Menu
        theme="dark"
        mode="horizontal"
        selectedKeys={[location.pathname]}
        items={menuItems}
        style={{ flex: 1, minWidth: 0 }}
      />

      <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
        <Button type="text" style={{ color: 'white' }}>
          <Avatar
            size="small"
            icon={<UserOutlined />}
            style={{ marginRight: 8 }}
          />
          {user ? user.name : 'Войти'}
        </Button>
      </Dropdown>
    </AntHeader>
  );
};

export default AppHeader;
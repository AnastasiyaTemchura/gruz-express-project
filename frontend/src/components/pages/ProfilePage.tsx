import React from 'react';
import { Card, Typography, Row, Col, List, Tag, Button, Divider, Descriptions } from 'antd';
import { 
  UserOutlined, 
  MailOutlined, 
  PhoneOutlined, 
  EnvironmentOutlined,
  EditOutlined,
  HistoryOutlined 
} from '@ant-design/icons';
import { useAuth } from '../../contexts/AuthContext';

const { Title, Paragraph } = Typography;

const ProfilePage: React.FC = () => {
  const { user, logout } = useAuth();

  // История заявок (заглушка)
  const applications = [
    { id: 1, date: '2024-01-15', from: 'Москва', to: 'Санкт-Петербург', status: 'Завершено' },
    { id: 2, date: '2024-01-20', from: 'Москва', to: 'Казань', status: 'В процессе' },
    { id: 3, date: '2024-01-25', from: 'Москва', to: 'Сочи', status: 'Ожидает' },
  ];

  // Текст роли для отображения
  const getRoleText = (role?: string) => {
    switch (role) {
      case 'admin': return { text: 'Администратор', color: 'red' };
      case 'manager': return { text: 'Менеджер', color: 'orange' };
      case 'client': return { text: 'Клиент', color: 'blue' };
      default: return { text: 'Пользователь', color: 'default' };
    }
  };

  const roleInfo = getRoleText(user?.role);

  return (
    <div>
      <Title level={2}>Личный кабинет</Title>
      
      <Row gutter={[24, 24]}>
        {/* Информация о пользователе */}
        <Col xs={24} md={8}>
          <Card 
            title="Личные данные" 
            extra={<Button icon={<EditOutlined />} type="link" />}
          >
            <div style={{ textAlign: 'center', marginBottom: 20 }}>
              <div style={{
                width: 100,
                height: 100,
                borderRadius: '50%',
                backgroundColor: '#1890ff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 15px',
                fontSize: '40px',
                color: 'white'
              }}>
                <UserOutlined />
              </div>
              <Title level={4}>{user?.name || 'Пользователь'}</Title>
              <Tag color={roleInfo.color}>{roleInfo.text}</Tag>
            </div>

            <Descriptions column={1} size="small">
              <Descriptions.Item label={<><MailOutlined /> Email</>}>
                {user?.email}
              </Descriptions.Item>
              <Descriptions.Item label={<><PhoneOutlined /> Телефон</>}>
                {user?.phone || 'Не указан'}
              </Descriptions.Item>
              <Descriptions.Item label={<><EnvironmentOutlined /> Город</>}>
                Москва
              </Descriptions.Item>
            </Descriptions>

            <Divider />

            <Button type="primary" block style={{ marginBottom: 10 }}>
              Редактировать профиль
            </Button>
            <Button onClick={logout} block danger>
              Выйти из системы
            </Button>
          </Card>
        </Col>

        {/* История заявок */}
        <Col xs={24} md={16}>
          <Card 
            title={<><HistoryOutlined /> История заявок</>}
          >
            <List
              dataSource={applications}
              renderItem={item => (
                <List.Item
                  actions={[<Button size="small">Подробнее</Button>]}
                >
                  <List.Item.Meta
                    title={`Заявка №${item.id} от ${item.date}`}
                    description={`${item.from} → ${item.to}`}
                  />
                  <Tag color={
                    item.status === 'Завершено' ? 'green' : 
                    item.status === 'В процессе' ? 'blue' : 'orange'
                  }>
                    {item.status}
                  </Tag>
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default ProfilePage;
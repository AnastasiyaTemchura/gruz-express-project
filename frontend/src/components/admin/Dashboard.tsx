import React from 'react';
import { Row, Col, Card, Statistic, Typography, Table, Space, Tag, Button } from 'antd';
import { 
  UserOutlined, 
  SolutionOutlined, 
  AppstoreOutlined, 
  PictureOutlined,
  ArrowUpOutlined
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const { Title, Paragraph } = Typography;

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const stats = [
    { title: 'Всего пользователей', value: 156, icon: <UserOutlined />, color: '#1890ff' },
    { title: 'Активные заявки', value: 24, icon: <SolutionOutlined />, color: '#52c41a' },
    { title: 'Услуги', value: 8, icon: <AppstoreOutlined />, color: '#faad14' },
    { title: 'Работы в портфолио', value: 42, icon: <PictureOutlined />, color: '#722ed1' },
  ];

  const recentApplications = [
    { id: 1, client: 'Иван Иванов', service: 'Квартирный переезд', status: 'В обработке', date: '2024-01-20' },
    { id: 2, client: 'Петр Петров', service: 'Офисный переезд', status: 'Выполняется', date: '2024-01-19' },
    { id: 3, client: 'Сидор Сидоров', service: 'Междугородняя перевозка', status: 'Завершено', date: '2024-01-18' },
  ];

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    { title: 'Клиент', dataIndex: 'client', key: 'client' },
    { title: 'Услуга', dataIndex: 'service', key: 'service' },
    { 
      title: 'Статус', 
      dataIndex: 'status', 
      key: 'status',
      render: (status: string) => {
        let color = 'default';
        if (status === 'В обработке') color = 'orange';
        if (status === 'Выполняется') color = 'blue';
        if (status === 'Завершено') color = 'green';
        return <Tag color={color}>{status}</Tag>;
      }
    },
    { title: 'Дата', dataIndex: 'date', key: 'date' },
    {
      title: 'Действия',
      key: 'actions',
      render: () => (
        <Space>
          <Button size="small">Просмотр</Button>
          <Button size="small" type="primary">Изменить</Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Title level={2}>Панель администратора</Title>
      <Paragraph>
        Добро пожаловать, {user?.name || user?.email}! Вы вошли как {user?.role === 'admin' ? 'Администратор' : 'Менеджер'}.
      </Paragraph>

      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        {stats.map((stat, index) => (
          <Col xs={24} sm={12} md={6} key={index}>
            <Card>
              <Statistic
                title={stat.title}
                value={stat.value}
                prefix={stat.icon}
                valueStyle={{ color: stat.color }}
                suffix={index === 0 ? <ArrowUpOutlined style={{ color: '#52c41a' }} /> : null}
              />
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col span={24}>
          <Card title="Быстрые действия">
            <Space wrap>
              <Button 
                type="primary" 
                onClick={() => navigate('/admin/applications')}
                icon={<SolutionOutlined />}
              >
                Управление заявками
              </Button>
              <Button 
                onClick={() => navigate('/admin/users')}
                icon={<UserOutlined />}
              >
                Пользователи
              </Button>
              <Button 
                onClick={() => navigate('/admin/services')}
                icon={<AppstoreOutlined />}
              >
                Услуги
              </Button>
              <Button 
                onClick={() => navigate('/admin/portfolio')}
                icon={<PictureOutlined />}
              >
                Портфолио
              </Button>
            </Space>
          </Card>
        </Col>
      </Row>

      <Card title="Последние заявки">
        <Table 
          dataSource={recentApplications} 
          columns={columns} 
          pagination={{ pageSize: 5 }}
          rowKey="id"
        />
      </Card>
    </div>
  );
};

export default Dashboard;
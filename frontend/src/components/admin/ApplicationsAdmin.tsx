import React from 'react';
import { Typography, Table, Button, Space, Tag, Input, Select } from 'antd';
import { SearchOutlined, PlusOutlined } from '@ant-design/icons';

const { Title } = Typography;
const { Option } = Select;

const ApplicationsAdmin: React.FC = () => {
  const data = [
    { id: 1, client: 'Иван Иванов', phone: '+7 (999) 123-45-67', status: 'new', date: '2024-01-20' },
    { id: 2, client: 'Петр Петров', phone: '+7 (999) 987-65-43', status: 'in_progress', date: '2024-01-19' },
    { id: 3, client: 'Сидор Сидоров', phone: '+7 (999) 555-55-55', status: 'completed', date: '2024-01-18' },
  ];

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    { title: 'Клиент', dataIndex: 'client', key: 'client' },
    { title: 'Телефон', dataIndex: 'phone', key: 'phone' },
    { 
      title: 'Статус', 
      dataIndex: 'status', 
      key: 'status',
      render: (status: string) => {
        const statusMap: any = {
          new: { text: 'Новая', color: 'blue' },
          in_progress: { text: 'В работе', color: 'orange' },
          completed: { text: 'Завершена', color: 'green' },
          cancelled: { text: 'Отменена', color: 'red' },
        };
        const item = statusMap[status] || { text: status, color: 'default' };
        return <Tag color={item.color}>{item.text}</Tag>;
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
          <Button size="small" danger>Удалить</Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Title level={2}>Управление заявками</Title>
      
      <Space style={{ marginBottom: 16, width: '100%', justifyContent: 'space-between' }}>
        <Space>
          <Input placeholder="Поиск..." prefix={<SearchOutlined />} style={{ width: 200 }} />
          <Select placeholder="Статус" style={{ width: 150 }}>
            <Option value="all">Все</Option>
            <Option value="new">Новые</Option>
            <Option value="in_progress">В работе</Option>
            <Option value="completed">Завершенные</Option>
          </Select>
        </Space>
        
        <Button type="primary" icon={<PlusOutlined />}>
          Новая заявка
        </Button>
      </Space>
      
      <Table dataSource={data} columns={columns} rowKey="id" />
    </div>
  );
};

export default ApplicationsAdmin;
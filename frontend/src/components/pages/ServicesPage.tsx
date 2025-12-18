import React from 'react';
import { Row, Col, Card, Typography } from 'antd';
import { 
  CarOutlined, 
  HomeOutlined, 
  BuildOutlined, 
  GlobalOutlined,
  SafetyOutlined,
  ClockCircleOutlined 
} from '@ant-design/icons';

const { Title, Paragraph } = Typography;

const ServicesPage: React.FC = () => {
  const services = [
    {
      icon: <HomeOutlined style={{ fontSize: '48px', color: '#1890ff' }} />,
      title: 'Квартирные переезды',
      description: 'Аккуратный и быстрый переезд квартиры, помощь в упаковке и погрузке.'
    },
    {
      icon: <BuildOutlined style={{ fontSize: '48px', color: '#52c41a' }} />,
      title: 'Офисные переезды',
      description: 'Переезд офиса с сохранением рабочего процесса, упаковка техники.'
    },
    {
      icon: <CarOutlined style={{ fontSize: '48px', color: '#faad14' }} />,
      title: 'Перевозка мебели',
      description: 'Бережная перевозка любой мебели, разборка и сборка при необходимости.'
    },
    {
      icon: <GlobalOutlined style={{ fontSize: '48px', color: '#722ed1' }} />,
      title: 'Междугородние перевозки',
      description: 'Грузоперевозки по всей России, соблюдение сроков доставки.'
    },
    {
      icon: <SafetyOutlined style={{ fontSize: '48px', color: '#f5222d' }} />,
      title: 'Перевозка хрупких грузов',
      description: 'Специальная упаковка и транспортировка хрупких предметов.'
    },
    {
      icon: <ClockCircleOutlined style={{ fontSize: '48px', color: '#13c2c2' }} />,
      title: 'Срочные перевозки',
      description: 'Экспресс-доставка грузов в кратчайшие сроки по городу.'
    },
  ];

  return (
    <div>
      <Title level={1} style={{ textAlign: 'center', marginBottom: 16 }}>
        Наши услуги
      </Title>
      <Paragraph style={{ textAlign: 'center', fontSize: '18px', marginBottom: '48px' }}>
        Полный спектр услуг по грузоперевозкам для частных и корпоративных клиентов
      </Paragraph>

      <Row gutter={[24, 24]}>
        {services.map((service, index) => (
          <Col xs={24} sm={12} md={8} key={index}>
            <Card 
              hoverable 
              style={{ height: '100%', textAlign: 'center' }}
            >
              <div style={{ marginBottom: 20 }}>
                {service.icon}
              </div>
              <Title level={3} style={{ marginBottom: 16 }}>
                {service.title}
              </Title>
              <Paragraph>
                {service.description}
              </Paragraph>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default ServicesPage;
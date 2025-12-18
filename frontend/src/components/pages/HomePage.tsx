import React from 'react';
import { Row, Col, Card, Button, Typography, Statistic, Steps } from 'antd';
import {
  RocketOutlined,
  SafetyOutlined,
  DollarOutlined,
  TeamOutlined,
  CalculatorOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Title, Paragraph } = Typography;

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  // Статистика компании
  const stats = [
    { title: 'Выполнено заявок', value: 1250, suffix: '+' },
    { title: 'Ддовольных клиентов', value: 980, suffix: '+' },
    { title: 'Лет на рынке', value: 15, suffix: '+' },
    { title: 'Профессионалов', value: 45, suffix: '+' },
  ];

  // Шаги работы
  const steps = [
    { title: 'Заявка', description: 'Оформление заявки онлайн или по телефону' },
    { title: 'Расчет', description: 'Быстрый расчет стоимости перевозки' },
    { title: 'Договор', description: 'Заключение договора и подготовка документов' },
    { title: 'Выполнение', description: 'Быстрая и надежная перевозка груза' },
  ];

  return (
    <div>
      {/* Баннер героя */}
      <section
        style={{
          background: 'linear-gradient(135deg, #1890ff 0%, #52c41a 100%)',
          color: 'white',
          padding: '80px 20px',
          textAlign: 'center',
          borderRadius: 8,
          marginBottom: 48,
        }}
      >
        <Title level={1} style={{ color: 'white' }}>
          Грузоперевозки по всей России
        </Title>
        <Title level={3} style={{ color: 'white', fontWeight: 'normal' }}>
          Быстро, надежно, выгодно
        </Title>
        <Paragraph style={{ fontSize: 18, margin: '24px 0 32px', maxWidth: 600, marginInline: 'auto' }}>
          Профессиональные грузоперевозки любой сложности. От квартирных переездов до промышленных грузов.
        </Paragraph>
        <Button
          type="primary"
          size="large"
          onClick={() => navigate('/application')}
          style={{ marginRight: 16 }}
        >
          <CalculatorOutlined /> Рассчитать стоимость
        </Button>
        <Button size="large" onClick={() => navigate('/contacts')}>
          <TeamOutlined /> Связаться с нами
        </Button>
      </section>

      {/* Статистика */}
      <Row gutter={[16, 16]} style={{ marginBottom: 48 }}>
        {stats.map((stat, index) => (
          <Col xs={24} sm={12} md={6} key={index}>
            <Card>
              <Statistic
                title={stat.title}
                value={stat.value}
                suffix={stat.suffix}
                valueStyle={{ color: '#1890ff' }}
              />
            </Card>
          </Col>
        ))}
      </Row>

      {/* Как мы работаем */}
      <section style={{ marginBottom: 48 }}>
        <Title level={2} style={{ textAlign: 'center', marginBottom: 32 }}>
          Как мы работаем
        </Title>
        <Steps
          current={-1}
          items={steps.map(step => ({
            title: step.title,
            description: step.description,
          }))}
          labelPlacement="vertical"
        />
      </section>

      {/* Преимущества */}
      <section>
        <Title level={2} style={{ textAlign: 'center', marginBottom: 32 }}>
          Наши преимущества
        </Title>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} md={6}>
            <Card hoverable>
              <RocketOutlined style={{ fontSize: 48, color: '#1890ff', marginBottom: 16 }} />
              <Title level={4}>Быстрая доставка</Title>
              <Paragraph>Соблюдаем сроки доставки по всему городу и за его пределы</Paragraph>
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card hoverable>
              <SafetyOutlined style={{ fontSize: 48, color: '#52c41a', marginBottom: 16 }} />
              <Title level={4}>Надежность</Title>
              <Paragraph>Гарантируем сохранность вашего груза на всем пути следования</Paragraph>
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card hoverable>
              <DollarOutlined style={{ fontSize: 48, color: '#faad14', marginBottom: 16 }} />
              <Title level={4}>Выгодные цены</Title>
              <Paragraph>Предлагаем конкурентные цены без скрытых платежей</Paragraph>
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card hoverable>
              <TeamOutlined style={{ fontSize: 48, color: '#722ed1', marginBottom: 16 }} />
              <Title level={4}>Профессионалы</Title>
              <Paragraph>Опытные грузчики и водители с многолетним стажем</Paragraph>
            </Card>
          </Col>
        </Row>
      </section>
    </div>
  );
};

export default HomePage;
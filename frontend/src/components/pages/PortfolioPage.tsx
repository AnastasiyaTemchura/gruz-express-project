import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Typography, Rate, Tag, Image, Avatar } from 'antd';
import { StarOutlined, UserOutlined, CalendarOutlined } from '@ant-design/icons';
import { portfolioService } from '../../services/portfolio.service';

const { Title, Paragraph, Text } = Typography;

const PortfolioPage: React.FC = () => {
  const [portfolioItems, setPortfolioItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPortfolio();
  }, []);

  const loadPortfolio = async () => {
    try {
      const response = await portfolioService.getAll();
      setPortfolioItems(response.data);
    } catch (error) {
      console.error('Error loading portfolio:', error);
    } finally {
      setLoading(false);
    }
  };

  const reviews = [
    { name: 'Иван Петров', date: '15.11.2024', rating: 5, text: 'Отличная работа! Переезд прошел быстро и без проблем.' },
    { name: 'Мария Сидорова', date: '10.11.2024', rating: 5, text: 'Спасибо за бережное отношение к вещам. Рекомендую!' },
    { name: 'Алексей Иванов', date: '05.11.2024', rating: 4, text: 'Всё вовремя, аккуратно. Небольшая задержка в начале, но в целом отлично.' },
    { name: 'Елена Ковалева', date: '01.11.2024', rating: 5, text: 'Лучшие грузчики! Работали быстро и профессионально.' },
  ];

  return (
    <div>
      <Title level={2}>Наши работы и отзывы</Title>
      <Paragraph style={{ fontSize: 16, marginBottom: 32 }}>
        Более 1000 успешных переездов и положительных отзывов от довольных клиентов.
      </Paragraph>

      {/* Выполненные работы */}
      <section style={{ marginBottom: 48 }}>
        <Title level={3}>Выполненные работы</Title>
        {loading ? (
          <div>Загрузка...</div>
        ) : (
          <Row gutter={[16, 16]}>
            {portfolioItems.map((item) => (
              <Col xs={24} sm={12} md={8} key={item.id}>
                <Card
                  cover={
                    <div
                      style={{
                        height: 200,
                        background: `url(${item.imageUrl}) center/cover`,
                        borderRadius: '8px 8px 0 0',
                      }}
                    />
                  }
                  actions={[
                    <div key="rating">
                      <Rate disabled defaultValue={item.rating} />
                    </div>,
                  ]}
                >
                  <Card.Meta
                    title={item.title}
                    description={
                      <>
                        <Paragraph ellipsis={{ rows: 2 }}>{item.description}</Paragraph>
                        <div style={{ marginTop: 16 }}>
                          <Text strong>Клиент: </Text>
                          <Text>{item.clientName}</Text>
                          <br />
                          <Text strong>Услуга: </Text>
                          <Tag color="blue">{item.serviceType}</Tag>
                          <br />
                          <Text strong>Дата: </Text>
                          <Text>{new Date(item.completedAt).toLocaleDateString()}</Text>
                        </div>
                      </>
                    }
                  />
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </section>

      {/* Отзывы клиентов */}
      <section>
        <Title level={3}>Отзывы наших клиентов</Title>
        <Row gutter={[16, 16]}>
          {reviews.map((review, index) => (
            <Col xs={24} sm={12} md={6} key={index}>
              <Card>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
                  <Avatar size={48} icon={<UserOutlined />} style={{ marginRight: 12 }} />
                  <div>
                    <Title level={5} style={{ margin: 0 }}>{review.name}</Title>
                    <Text type="secondary">
                      <CalendarOutlined /> {review.date}
                    </Text>
                  </div>
                </div>
                <Rate disabled value={review.rating} />
                <Paragraph style={{ marginTop: 16 }}>{review.text}</Paragraph>
              </Card>
            </Col>
          ))}
        </Row>
      </section>

      {/* Статистика */}
      <section style={{ marginTop: 48 }}>
        <Card>
          <Row gutter={[32, 32]}>
            <Col xs={24} sm={12} md={6} style={{ textAlign: 'center' }}>
              <Title level={1} style={{ color: '#1890ff', margin: 0 }}>1000+</Title>
              <Text>Выполненных заказов</Text>
            </Col>
            <Col xs={24} sm={12} md={6} style={{ textAlign: 'center' }}>
              <Title level={1} style={{ color: '#52c41a', margin: 0 }}>98%</Title>
              <Text>Довольных клиентов</Text>
            </Col>
            <Col xs={24} sm={12} md={6} style={{ textAlign: 'center' }}>
              <Title level={1} style={{ color: '#faad14', margin: 0 }}>45</Title>
              <Text>Профессионалов в команде</Text>
            </Col>
            <Col xs={24} sm={12} md={6} style={{ textAlign: 'center' }}>
              <Title level={1} style={{ color: '#722ed1', margin: 0 }}>15</Title>
              <Text>Лет на рынке</Text>
            </Col>
          </Row>
        </Card>
      </section>
    </div>
  );
};

export default PortfolioPage;
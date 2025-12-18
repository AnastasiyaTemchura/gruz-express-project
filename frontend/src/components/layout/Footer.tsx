import React from 'react';
import { Layout, Row, Col, Typography, Space } from 'antd';
import {
  PhoneOutlined,
  MailOutlined,
  EnvironmentOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons';

const { Footer: AntFooter } = Layout;
const { Title, Text } = Typography;

const AppFooter: React.FC = () => {
  return (
    <AntFooter style={{ background: '#001529', color: 'white' }}>
      <div className="container">
        <Row gutter={[32, 32]}>
          <Col xs={24} sm={12} md={6}>
            <Title level={4} style={{ color: 'white' }}>
              ГрузЭкспресс
            </Title>
            <Text style={{ color: 'rgba(255,255,255,0.65)' }}>
              Надежные грузоперевозки по всей России
            </Text>
          </Col>

          <Col xs={24} sm={12} md={6}>
            <Title level={5} style={{ color: 'white' }}>
              Контакты
            </Title>
            <Space direction="vertical">
              <Text style={{ color: 'rgba(255,255,255,0.65)' }}>
                <PhoneOutlined /> +7 (999) 123-45-67
              </Text>
              <Text style={{ color: 'rgba(255,255,255,0.65)' }}>
                <MailOutlined /> info@gruzexpress.ru
              </Text>
              <Text style={{ color: 'rgba(255,255,255,0.65)' }}>
                <EnvironmentOutlined /> г. Москва, ул. Грузовая, д. 10
              </Text>
            </Space>
          </Col>

          <Col xs={24} sm={12} md={6}>
            <Title level={5} style={{ color: 'white' }}>
              Часы работы
            </Title>
            <Space direction="vertical">
              <Text style={{ color: 'rgba(255,255,255,0.65)' }}>
                <ClockCircleOutlined /> Пн-Пт: 9:00-18:00
              </Text>
              <Text style={{ color: 'rgba(255,255,255,0.65)' }}>
                <ClockCircleOutlined /> Сб: 10:00-16:00
              </Text>
              <Text style={{ color: 'rgba(255,255,255,0.65)' }}>
                <ClockCircleOutlined /> Вс: выходной
              </Text>
            </Space>
          </Col>

          <Col xs={24} sm={12} md={6}>
            <Title level={5} style={{ color: 'white' }}>
              Быстрые ссылки
            </Title>
            <Space direction="vertical">
              <a href="/services" style={{ color: 'rgba(255,255,255,0.65)' }}>
                Услуги
              </a>
              <a href="/portfolio" style={{ color: 'rgba(255,255,255,0.65)' }}>
                Наши работы
              </a>
              <a href="/application" style={{ color: 'rgba(255,255,255,0.65)' }}>
                Оформить заявку
              </a>
              <a href="/contacts" style={{ color: 'rgba(255,255,255,0.65)' }}>
                Контакты
              </a>
            </Space>
          </Col>
        </Row>

        <div style={{ marginTop: 32, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <Text style={{ color: 'rgba(255,255,255,0.45)' }}>
            © {new Date().getFullYear()} ГрузЭкспресс. Все права защищены.
          </Text>
        </div>
      </div>
    </AntFooter>
  );
};

export default AppFooter;
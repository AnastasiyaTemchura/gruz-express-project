import React from 'react';
import { Row, Col, Typography, Card, Image } from 'antd';
import { TeamOutlined, SafetyOutlined, TrophyOutlined, BankOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;

const AboutPage: React.FC = () => {
  const teamMembers = [
    { name: 'Иванов Иван', position: 'Генеральный директор', experience: '15 лет' },
    { name: 'Петрова Мария', position: 'Менеджер по работе с клиентами', experience: '8 лет' },
    { name: 'Сидоров Алексей', position: 'Начальник транспортного отдела', experience: '12 лет' },
    { name: 'Козлова Анна', position: 'Логист', experience: '10 лет' },
  ];

  return (
    <div>
      <Title level={2}>О компании</Title>
      
      {/* История и миссия */}
      <section style={{ marginBottom: 48 }}>
        <Row gutter={[32, 32]}>
          <Col xs={24} lg={12}>
            <Card title="Наша история">
              <Paragraph>
                Компания «ГрузЭкспресс» была основана в 2010 году и за 15 лет работы стала одним из лидеров 
                рынка грузоперевозок в регионе. Начиная с одного грузовика и небольшой команды, мы выросли 
                до современной компании с собственным автопарком и штатом профессионалов.
              </Paragraph>
              <Paragraph>
                За годы работы мы перевезли более 10 000 тонн грузов, выполнили более 5 000 переездов 
                и заслужили доверие тысяч клиентов.
              </Paragraph>
            </Card>
          </Col>
          <Col xs={24} lg={12}>
            <Card title="Наша миссия">
              <Paragraph>
                Мы стремимся сделать переезды и грузоперевозки максимально комфортными и безопасными 
                для наших клиентов. Наша цель — предоставлять услуги высочайшего качества по доступным ценам.
              </Paragraph>
              <Paragraph>
                Мы ценим доверие каждого клиента и гарантируем индивидуальный подход, надежность 
                и соблюдение сроков.
              </Paragraph>
            </Card>
          </Col>
        </Row>
      </section>

      {/* Ценности компании */}
      <section style={{ marginBottom: 48 }}>
        <Title level={3}>Наши ценности</Title>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} md={6}>
            <Card hoverable>
              <SafetyOutlined style={{ fontSize: 48, color: '#1890ff', marginBottom: 16 }} />
              <Title level={4}>Надежность</Title>
              <Paragraph>Мы соблюдаем сроки и гарантируем сохранность вашего груза</Paragraph>
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card hoverable>
              <TeamOutlined style={{ fontSize: 48, color: '#52c41a', marginBottom: 16 }} />
              <Title level={4}>Профессионализм</Title>
              <Paragraph>Наши сотрудники — опытные специалисты с многолетним стажем</Paragraph>
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card hoverable>
              <TrophyOutlined style={{ fontSize: 48, color: '#faad14', marginBottom: 16 }} />
              <Title level={4}>Качество</Title>
              <Paragraph>Используем современное оборудование и материалы</Paragraph>
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card hoverable>
              <BankOutlined style={{ fontSize: 48, color: '#722ed1', marginBottom: 16 }} />
              <Title level={4}>Ответственность</Title>
              <Paragraph>Несем полную ответственность за каждую выполненную работу</Paragraph>
            </Card>
          </Col>
        </Row>
      </section>

      {/* Команда */}
      <section style={{ marginBottom: 48 }}>
        <Title level={3}>Наша команда</Title>
        <Row gutter={[16, 16]}>
          {teamMembers.map((member, index) => (
            <Col xs={24} sm={12} md={6} key={index}>
              <Card
                cover={
                  <div
                    style={{
                      height: 200,
                      background: '#f0f2f5',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: '8px 8px 0 0',
                    }}
                  >
                    <TeamOutlined style={{ fontSize: 64, color: '#1890ff' }} />
                  </div>
                }
              >
                <Card.Meta
                  title={member.name}
                  description={
                    <>
                      <Paragraph style={{ margin: 0 }}>{member.position}</Paragraph>
                      <Paragraph type="secondary">Опыт работы: {member.experience}</Paragraph>
                    </>
                  }
                />
              </Card>
            </Col>
          ))}
        </Row>
      </section>

      {/* Документы и страхование */}
      <section>
        <Title level={3}>Документы и страхование</Title>
        <Card>
          <Row gutter={[32, 32]}>
            <Col xs={24} md={12}>
              <Title level={4}>Наши документы</Title>
              <ul>
                <li>Лицензия на грузоперевозки №123456789</li>
                <li>Свидетельство о регистрации юридического лица</li>
                <li>Разрешение на международные перевозки</li>
                <li>Сертификат соответствия ГОСТ</li>
                <li>Санитарно-эпидемиологическое заключение</li>
              </ul>
            </Col>
            <Col xs={24} md={12}>
              <Title level={4}>Страхование груза</Title>
              <Paragraph>
                Все перевозки застрахованы в страховой компании «Росгосстрах» на сумму до 5 000 000 рублей.
              </Paragraph>
              <Paragraph>
                Мы предоставляем полный пакет документов, включая страховой полис, договор перевозки 
                и все необходимые сопроводительные документы.
              </Paragraph>
              <Paragraph>
                В случае повреждения груза мы осуществляем компенсацию в течение 7 рабочих дней.
              </Paragraph>
            </Col>
          </Row>
        </Card>
      </section>
    </div>
  );
};

export default AboutPage;
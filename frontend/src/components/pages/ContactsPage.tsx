import React, { useState, useEffect } from 'react';
import { Row, Col, Typography, Card, List, Input, Button, Form, message } from 'antd';
import { PhoneOutlined, MailOutlined, EnvironmentOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { contactService } from '../../services/contact.service';

const { Title, Paragraph, Text } = Typography;
const { TextArea } = Input;

const ContactsPage: React.FC = () => {
  const [contacts, setContacts] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [form] = Form.useForm();

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async () => {
    try {
      const response = await contactService.get();
      setContacts(response.data);
    } catch (error) {
      console.error('Error loading contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  const onFinish = async (values: any) => {
    try {
      // Здесь можно добавить отправку формы на сервер
      console.log('Form values:', values);
      message.success('Сообщение отправлено! Мы свяжемся с вами в ближайшее время.');
      form.resetFields();
    } catch (error) {
      message.error('Ошибка при отправке сообщения');
    }
  };

  const contactInfo = [
    {
      icon: <PhoneOutlined style={{ fontSize: 24, color: '#1890ff' }} />,
      title: 'Телефоны',
      content: ['+7 (999) 123-45-67', '+7 (800) 555-35-35'],
    },
    {
      icon: <MailOutlined style={{ fontSize: 24, color: '#52c41a' }} />,
      title: 'Email',
      content: ['info@gruzexpress.ru', 'sales@gruzexpress.ru'],
    },
    {
      icon: <EnvironmentOutlined style={{ fontSize: 24, color: '#faad14' }} />,
      title: 'Адрес',
      content: ['г. Москва, ул. Грузовая, д. 10', 'БЦ "Грузовой", офис 305'],
    },
    {
      icon: <ClockCircleOutlined style={{ fontSize: 24, color: '#722ed1' }} />,
      title: 'График работы',
      content: ['Пн-Пт: 9:00-18:00', 'Сб: 10:00-16:00', 'Вс: выходной'],
    },
  ];

  return (
    <div>
      <Title level={2}>Контакты</Title>
      <Paragraph style={{ fontSize: 16, marginBottom: 32 }}>
        Свяжитесь с нами любым удобным способом. Мы всегда готовы помочь!
      </Paragraph>

      {/* Контактная информация */}
      <section style={{ marginBottom: 48 }}>
        <Row gutter={[16, 16]}>
          {contactInfo.map((item, index) => (
            <Col xs={24} sm={12} md={6} key={index}>
              <Card hoverable>
                <div style={{ textAlign: 'center', marginBottom: 16 }}>
                  {item.icon}
                  <Title level={4} style={{ marginTop: 8 }}>{item.title}</Title>
                </div>
                <List
                  dataSource={item.content}
                  renderItem={(text) => (
                    <List.Item style={{ justifyContent: 'center' }}>
                      <Text>{text}</Text>
                    </List.Item>
                  )}
                />
              </Card>
            </Col>
          ))}
        </Row>
      </section>

      {/* Карта и форма обратной связи */}
      <section style={{ marginBottom: 48 }}>
        <Row gutter={[32, 32]}>
          <Col xs={24} lg={12}>
            <Card title="Напишите нам">
              <Form form={form} layout="vertical" onFinish={onFinish}>
                <Form.Item
                  name="name"
                  label="Ваше имя"
                  rules={[{ required: true, message: 'Введите ваше имя' }]}
                >
                  <Input size="large" />
                </Form.Item>

                <Form.Item
                  name="email"
                  label="Email"
                  rules={[
                    { required: true, message: 'Введите email' },
                    { type: 'email', message: 'Введите корректный email' },
                  ]}
                >
                  <Input size="large" />
                </Form.Item>

                <Form.Item
                  name="phone"
                  label="Телефон"
                  rules={[{ required: true, message: 'Введите телефон' }]}
                >
                  <Input size="large" />
                </Form.Item>

                <Form.Item
                  name="message"
                  label="Сообщение"
                  rules={[{ required: true, message: 'Введите сообщение' }]}
                >
                  <TextArea rows={4} />
                </Form.Item>

                <Form.Item>
                  <Button type="primary" htmlType="submit" size="large">
                    Отправить сообщение
                  </Button>
                </Form.Item>
              </Form>
            </Card>
          </Col>

          <Col xs={24} lg={12}>
            <Card title="Мы на карте">
              <div
                style={{
                  height: 400,
                  background: '#f0f2f5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 8,
                }}
              >
                <div style={{ textAlign: 'center' }}>
                  <EnvironmentOutlined style={{ fontSize: 64, color: '#1890ff', marginBottom: 16 }} />
                  <Title level={4}>Карта Google Maps</Title>
                  <Paragraph>
                    <Text strong>Адрес: </Text>г. Москва, ул. Грузовая, д. 10
                  </Paragraph>
                  <Paragraph>
                    <Text strong>Ближайшее метро: </Text>Грузовая (5 минут пешком)
                  </Paragraph>
                </div>
              </div>
            </Card>
          </Col>
        </Row>
      </section>

      {/* Реквизиты компании */}
      <section>
        <Card title="Реквизиты компании">
          <Row gutter={[32, 32]}>
            <Col xs={24} md={12}>
              <Title level={4}>Юридическая информация</Title>
              <List>
                <List.Item>
                  <Text strong>Название: </Text>ООО «ГрузЭкспресс»
                </List.Item>
                <List.Item>
                  <Text strong>ИНН: </Text>1234567890
                </List.Item>
                <List.Item>
                  <Text strong>ОГРН: </Text>1234567890123
                </List.Item>
                <List.Item>
                  <Text strong>КПП: </Text>123456789
                </List.Item>
                <List.Item>
                  <Text strong>Банк: </Text>ПАО «Сбербанк»
                </List.Item>
              </List>
            </Col>
            <Col xs={24} md={12}>
              <Title level={4}>Для партнеров</Title>
              <Paragraph>
                Мы открыты для сотрудничества с транспортными компаниями, логистическими центрами 
                и корпоративными клиентами.
              </Paragraph>
              <Paragraph>
                Для обсуждения условий партнерства обращайтесь по телефону: 
                <Text strong> +7 (999) 123-45-67</Text> (отдел партнерства)
              </Paragraph>
              <Paragraph>
                Или напишите на email: <Text strong>partners@gruzexpress.ru</Text>
              </Paragraph>
            </Col>
          </Row>
        </Card>
      </section>
    </div>
  );
};

export default ContactsPage;
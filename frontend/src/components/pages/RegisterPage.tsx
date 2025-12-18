import React, { useState } from 'react';
import { Card, Form, Input, Button, Typography, message, Row, Col } from 'antd';
import { UserOutlined, MailOutlined, LockOutlined, PhoneOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';

const { Title, Text } = Typography;

const RegisterPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      // Временная заглушка для регистрации
      console.log('Регистрация:', values);
      message.success('Регистрация прошла успешно! Теперь вы можете войти.');
      navigate('/login');
    } catch (error) {
      message.error('Ошибка при регистрации');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Row justify="center" align="middle" style={{ minHeight: '80vh' }}>
      <Col xs={24} sm={20} md={16} lg={12} xl={8}>
        <Card>
          <Title level={2} style={{ textAlign: 'center', marginBottom: 30 }}>
            Регистрация
          </Title>

          <Form
            name="register"
            onFinish={onFinish}
            layout="vertical"
          >
            <Form.Item
              label="Имя"
              name="name"
              rules={[{ required: true, message: 'Пожалуйста, введите имя' }]}
            >
              <Input 
                prefix={<UserOutlined />} 
                placeholder="Ваше имя" 
                size="large"
              />
            </Form.Item>

            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: 'Пожалуйста, введите email' },
                { type: 'email', message: 'Некорректный email' }
              ]}
            >
              <Input 
                prefix={<MailOutlined />} 
                placeholder="Ваш email" 
                size="large"
              />
            </Form.Item>

            <Form.Item
              label="Телефон"
              name="phone"
              rules={[{ required: true, message: 'Пожалуйста, введите телефон' }]}
            >
              <Input 
                prefix={<PhoneOutlined />} 
                placeholder="+7 (999) 123-45-67" 
                size="large"
              />
            </Form.Item>

            <Form.Item
              label="Пароль"
              name="password"
              rules={[
                { required: true, message: 'Пожалуйста, введите пароль' },
                { min: 6, message: 'Пароль должен быть минимум 6 символов' }
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Пароль"
                size="large"
              />
            </Form.Item>

            <Form.Item
              label="Подтвердите пароль"
              name="confirmPassword"
              dependencies={['password']}
              rules={[
                { required: true, message: 'Пожалуйста, подтвердите пароль' },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue('password') === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error('Пароли не совпадают'));
                  },
                }),
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Подтвердите пароль"
                size="large"
              />
            </Form.Item>

            <Form.Item>
              <Button 
                type="primary" 
                htmlType="submit" 
                loading={loading}
                block
                size="large"
              >
                Зарегистрироваться
              </Button>
            </Form.Item>
          </Form>

          <div style={{ textAlign: 'center', marginTop: 20 }}>
            <Text>Уже есть аккаунт? </Text>
            <Link to="/login">Войти</Link>
          </div>
        </Card>
      </Col>
    </Row>
  );
};

export default RegisterPage;
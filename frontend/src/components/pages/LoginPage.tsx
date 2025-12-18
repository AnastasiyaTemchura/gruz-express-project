import React, { useState } from 'react';
import { Card, Form, Input, Button, Typography, Alert, Row, Col, Divider } from 'antd';
import { UserOutlined, LockOutlined, LoginOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const { Title, Text, Paragraph } = Typography;

const LoginPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { login } = useAuth();

  const onFinish = async (values: { email: string; password: string }) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await login(values.email, values.password);
      
      if (result.success) {
        // Редирект в зависимости от роли
        if (values.email.includes('admin') || values.email.includes('manager')) {
          navigate('/admin');
        } else {
          navigate('/');
        }
      } else {
        setError(result.message);
      }
    } catch (err: any) {
      setError('Произошла ошибка при входе. Попробуйте снова.');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Row justify="center" align="middle" style={{ minHeight: '80vh' }}>
      <Col xs={24} sm={20} md={16} lg={12} xl={8}>
        <Card>
          <Title level={2} style={{ textAlign: 'center', marginBottom: 30 }}>
            <LoginOutlined /> Вход в систему
          </Title>

          {/* Отображение ошибок */}
          {error && (
            <Alert 
              message="Ошибка входа" 
              description={error}
              type="error" 
              showIcon
              style={{ marginBottom: 20 }}
            />
          )}

          {/* Форма входа */}
          <Form
            name="login"
            initialValues={{ 
              email: 'admin@gruzexpress.ru',
              password: 'Admin123!'
            }}
            onFinish={onFinish}
            layout="vertical"
          >
            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: 'Пожалуйста, введите email' },
                { type: 'email', message: 'Некорректный email' }
              ]}
            >
              <Input 
                prefix={<UserOutlined />} 
                placeholder="Ваш email" 
                size="large"
                disabled={loading}
              />
            </Form.Item>

            <Form.Item
              label="Пароль"
              name="password"
              rules={[{ required: true, message: 'Пожалуйста, введите пароль' }]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Ваш пароль"
                size="large"
                disabled={loading}
              />
            </Form.Item>

            <Form.Item>
              <Button 
                type="primary" 
                htmlType="submit" 
                loading={loading}
                block
                size="large"
                icon={<LoginOutlined />}
              >
                {loading ? 'Вход...' : 'Войти'}
              </Button>
            </Form.Item>
          </Form>

          <Divider>Или</Divider>

          {/* Ссылка на регистрацию */}
          <div style={{ textAlign: 'center', marginBottom: 20 }}>
            <Text>Нет аккаунта? </Text>
            <Link to="/register">Зарегистрироваться</Link>
          </div>

          {/* Тестовые данные */}
          <Card 
            title="📋 Тестовые данные для входа" 
            size="small"
            type="inner"
            style={{ marginTop: 20 }}
          >
            <Paragraph style={{ margin: 0 }}>
              <strong>👑 Администратор:</strong><br />
              Email: admin@gruzexpress.ru<br />
              Пароль: Admin123! или Admin123
            </Paragraph>
            
            <Divider style={{ margin: '10px 0' }} />
            
            <Paragraph style={{ margin: 0 }}>
              <strong>👨‍💼 Менеджер:</strong><br />
              Email: manager@gruzexpress.ru<br />
              Пароль: Manager123!
            </Paragraph>
            
            <Divider style={{ margin: '10px 0' }} />
            
            <Paragraph style={{ margin: 0 }}>
              <strong>👤 Клиент:</strong><br />
              Email: client@test.ru<br />
              Пароль: Client123!
            </Paragraph>
          </Card>
        </Card>
      </Col>
    </Row>
  );
};

export default LoginPage;
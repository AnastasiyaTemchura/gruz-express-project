import React, { useState } from 'react';
import { Card, Form, Radio, InputNumber, Button, Alert, Typography } from 'antd';
import { CalculatorOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Title, Text } = Typography;

const ApplicationCalculator: React.FC = () => {
  const [vehicleType, setVehicleType] = useState<'gazelle' | 'truck'>('gazelle');
  const [distance, setDistance] = useState<number>(10);
  const [hasLoaders, setHasLoaders] = useState<boolean>(false);
  const [calculatedPrice, setCalculatedPrice] = useState<number | null>(null);
  const navigate = useNavigate();

  const calculatePrice = () => {
    const basePrice = vehicleType === 'gazelle' ? 1000 : 3000;
    const distanceMultiplier = distance * 50;
    const loadersFee = hasLoaders ? 2000 : 0;
    const total = basePrice + distanceMultiplier + loadersFee;
    setCalculatedPrice(total);
  };

  const handleCreateApplication = () => {
    navigate('/application');
  };

  return (
    <Card>
      <Title level={4}><CalculatorOutlined /> Калькулятор стоимости перевозки</Title>
      <Form layout="vertical">
        <Form.Item label="Тип машины">
          <Radio.Group 
            value={vehicleType} 
            onChange={(e) => setVehicleType(e.target.value)}
            style={{ marginBottom: 16 }}
          >
            <Radio.Button value="gazelle">Газель (до 1.5 тонн)</Radio.Button>
            <Radio.Button value="truck">Фура (до 20 тонн)</Radio.Button>
          </Radio.Group>
        </Form.Item>

        <Form.Item label="Расстояние (км)">
          <InputNumber
            min={1}
            max={10000}
            value={distance}
            onChange={(value) => setDistance(value || 10)}
            style={{ width: '100%' }}
          />
        </Form.Item>

        <Form.Item label="Грузчики">
          <Radio.Group 
            value={hasLoaders} 
            onChange={(e) => setHasLoaders(e.target.value)}
            style={{ marginBottom: 16 }}
          >
            <Radio value={true}>Да, нужны грузчики (+2000₽)</Radio>
            <Radio value={false}>Нет, грузчики не нужны</Radio>
          </Radio.Group>
        </Form.Item>

        <Button type="primary" onClick={calculatePrice} block style={{ marginBottom: 16 }}>
          Рассчитать стоимость
        </Button>

        {calculatedPrice !== null && (
          <Alert
            message={`Примерная стоимость: ${calculatedPrice.toFixed(2)}₽`}
            type="success"
            showIcon
            style={{ marginBottom: 16 }}
          />
        )}

        <Button onClick={handleCreateApplication} block>
          Оформить заявку
        </Button>
      </Form>
    </Card>
  );
};

export default ApplicationCalculator;
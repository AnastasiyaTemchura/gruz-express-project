import React, { useState } from 'react';
import { Form, Input, Button, Radio, InputNumber, Alert, Typography, Steps, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { applicationService } from '../../services/application.service';

const { Title, Text } = Typography;
const { TextArea } = Input;

const ApplicationPage: React.FC = () => {
  const [form] = Form.useForm();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [calculatedPrice, setCalculatedPrice] = useState<number | null>(null);

  const calculatePrice = (values: any) => {
    const basePrice = values.vehicleType === 'gazelle' ? 1000 : 3000;
    const distanceMultiplier = values.distance * 50;
    const loadersFee = values.hasLoaders ? 2000 : 0;
    const total = basePrice + distanceMultiplier + loadersFee;
    setCalculatedPrice(total);
  };

  const onValuesChange = (changedValues: any, allValues: any) => {
    if (changedValues.vehicleType || changedValues.distance || changedValues.hasLoaders) {
      calculatePrice(allValues);
    }
  };

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      const applicationData = {
        ...values,
        approximatePrice: calculatedPrice,
        clientName: user?.name || values.clientName,
        clientEmail: user?.email || values.clientEmail,
        clientPhone: user?.phone || values.clientPhone,
      };

      await applicationService.create(applicationData);
      message.success('Заявка успешно отправлена!');
      form.resetFields();
      setCalculatedPrice(null);
      setCurrentStep(0);
      navigate('/profile');
    } catch (error) {
      message.error('Ошибка при отправке заявки');
    } finally {
      setLoading(false);
    }
  };

  const stepItems = [
    { title: 'Данные о грузе', description: 'Шаг 1: Укажите параметры перевозки' },
    { title: 'Контактные данные', description: 'Шаг 2: Заполните контактную информацию' },
    { title: 'Подтверждение', description: 'Шаг 3: Проверьте данные и отправьте заявку' },
  ];

  const next = () => {
    setCurrentStep(currentStep + 1);
  };

  const prev = () => {
    setCurrentStep(currentStep - 1);
  };

  const step1Content = (
    <>
      <Form.Item
        name="vehicleType"
        label="Тип машины"
        rules={[{ required: true, message: 'Выберите тип машины' }]}
      >
        <Radio.Group>
          <Radio.Button value="gazelle">Газель (до 1.5 тонн)</Radio.Button>
          <Radio.Button value="truck">Фура (до 20 тонн)</Radio.Button>
        </Radio.Group>
      </Form.Item>

      <Form.Item
        name="distance"
        label="Расстояние (км)"
        rules={[{ required: true, message: 'Введите расстояние' }]}
      >
        <InputNumber min={1} max={10000} style={{ width: '100%' }} />
      </Form.Item>

      <Form.Item name="hasLoaders" label="Грузчики">
        <Radio.Group>
          <Radio value={true}>Да, нужны грузчики (+2000₽)</Radio>
          <Radio value={false}>Нет, грузчики не нужны</Radio>
        </Radio.Group>
      </Form.Item>

      <Form.Item name="description" label="Описание груза">
        <TextArea rows={4} placeholder="Опишите, что нужно перевезти" />
      </Form.Item>

      {calculatedPrice !== null && (
        <Alert
          message={`Примерная стоимость: ${calculatedPrice.toFixed(2)}₽`}
          type="success"
          showIcon
          style={{ marginBottom: 24 }}
        />
      )}
    </>
  );

  const step2Content = (
    <>
      {!user && (
        <>
          <Form.Item
            name="clientName"
            label="Ваше имя"
            rules={[{ required: true, message: 'Введите ваше имя' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="clientEmail"
            label="Email"
            rules={[
              { required: true, message: 'Введите email' },
              { type: 'email', message: 'Введите корректный email' },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="clientPhone"
            label="Телефон"
            rules={[{ required: true, message: 'Введите телефон' }]}
          >
            <Input />
          </Form.Item>
        </>
      )}

      {user && (
        <Alert
          message="Ваши контактные данные будут использованы из профиля"
          type="info"
          showIcon
          style={{ marginBottom: 24 }}
        />
      )}
    </>
  );

  const step3Content = (
    <>
      <Alert
        message="Проверьте данные перед отправкой"
        type="warning"
        showIcon
        style={{ marginBottom: 24 }}
      />
      <div style={{ background: '#f6ffed', padding: 16, borderRadius: 8, marginBottom: 24 }}>
        <Title level={4}>Сводка заявки</Title>
        <Text>После отправки с вами свяжется менеджер для уточнения деталей.</Text>
      </div>
    </>
  );

  const stepContents = [step1Content, step2Content, step3Content];

  return (
    <div>
      <Title level={2}>Оформление заявки на перевозку</Title>
      <Steps current={currentStep} items={stepItems} style={{ marginBottom: 32 }} />

      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        onValuesChange={onValuesChange}
        initialValues={{
          vehicleType: 'gazelle',
          distance: 10,
          hasLoaders: false,
        }}
      >
        <div style={{ marginBottom: 32 }}>{stepContents[currentStep]}</div>

        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          {currentStep > 0 && (
            <Button onClick={prev}>
              Назад
            </Button>
          )}
          {currentStep < stepItems.length - 1 && (
            <Button type="primary" onClick={next}>
              Далее
            </Button>
          )}
          {currentStep === stepItems.length - 1 && (
            <Button type="primary" htmlType="submit" loading={loading}>
              Отправить заявку
            </Button>
          )}
        </div>
      </Form>
    </div>
  );
};

export default ApplicationPage;
import { Edit, useForm } from '@refinedev/antd';
import { Form, Input, InputNumber } from 'antd';

export const FuelEdit = () => {
  const { formProps, saveButtonProps } = useForm();

  return (
    <Edit saveButtonProps={saveButtonProps}>
      <Form {...formProps} layout="vertical">
        <Form.Item label={'Name'} name={['name']} rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label={'Cf CO2'} name={['cf_co2']} rules={[{ required: true }]}>
          <InputNumber />
        </Form.Item>
        <Form.Item label={'Cf CH4'} name={['cf_ch4']} rules={[{ required: true }]}>
          <InputNumber />
        </Form.Item>
        <Form.Item label={'Cf N2O'} name={['cf_n2o']} rules={[{ required: true }]}>
          <InputNumber />
        </Form.Item>
        <Form.Item label={'WtW'} name={['wtw']} rules={[{ required: true }]}>
          <InputNumber />
        </Form.Item>
        <Form.Item label={'LCV'} name={['lcv']} rules={[{ required: true }]}>
          <InputNumber />
        </Form.Item>
        <Form.Item label={'Slip'} name={['slip']} rules={[{ required: true }]}>
          <InputNumber />
        </Form.Item>
        <Form.Item label={'index'} name={['index']} rules={[{ required: true }]}>
          <InputNumber />
        </Form.Item>
      </Form>
    </Edit>
  );
};

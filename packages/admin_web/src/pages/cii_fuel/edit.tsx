import { Edit, useForm } from '@refinedev/antd';
import { Form, Input, InputNumber } from 'antd';

export const CIIFuelEdit = () => {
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
        <Form.Item label={'index'} name={['index']} rules={[{ required: true }]}>
          <InputNumber />
        </Form.Item>
      </Form>
    </Edit>
  );
};

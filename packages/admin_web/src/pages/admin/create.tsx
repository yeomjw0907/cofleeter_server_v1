import { Create, useForm } from '@refinedev/antd';
import { Form, Input } from 'antd';

export const AdminCreate = () => {
  const { formProps, saveButtonProps } = useForm();

  return (
    <Create saveButtonProps={saveButtonProps}>
      <Form {...formProps} layout="vertical">
        <Form.Item label={'Email'} name={['username']} rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label={'Password'} name={['password']} rules={[{ required: true }]}>
          <Input />
        </Form.Item>
      </Form>
    </Create>
  );
};

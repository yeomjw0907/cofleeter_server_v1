import { Edit, useForm } from '@refinedev/antd';
import { Form, Input } from 'antd';

export const AdminEdit = () => {
  const { formProps, saveButtonProps, formLoading } = useForm();

  return (
    <Edit canDelete={false} saveButtonProps={saveButtonProps} isLoading={formLoading}>
      <Form {...formProps} layout="vertical">
        <Form.Item label={'Password'} name={['password']} rules={[{ required: true }]}>
          <Input />
        </Form.Item>
      </Form>
    </Edit>
  );
};

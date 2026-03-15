import { Edit, useForm } from '@refinedev/antd';
import { Form, Input, Switch } from 'antd';
import { DateTimePicker } from '../../components';

export const UserEdit = () => {
  const { formProps, saveButtonProps, formLoading } = useForm();

  return (
    <Edit canDelete={formProps.initialValues?.disabled} saveButtonProps={saveButtonProps} isLoading={formLoading}>
      <Form {...formProps} layout="vertical">
        <Form.Item label={'Email'} name={['email']} rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label={'First Name'} name={['first_name']} rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label={'Last Name'} name={['last_name']} rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label={'Phone Number'} name={['phone_number']} rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label={'Company Name'} name={['company_name']} rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label={'Registered Timestamp'} name={['registered_timestamp']} rules={[{ required: true }]}>
          <DateTimePicker showTime />
        </Form.Item>
        <Form.Item label={'Disabled'} name={['disabled']} rules={[{ required: true }]}>
          <Switch />
        </Form.Item>
      </Form>
    </Edit>
  );
};

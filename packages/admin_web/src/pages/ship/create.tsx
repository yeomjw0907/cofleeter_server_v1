import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons';
import { Create, useForm } from '@refinedev/antd';
import { Button, Form, Input, InputNumber, Space } from 'antd';

export const ShipCreate = () => {
  const { formProps, saveButtonProps } = useForm();

  return (
    <Create saveButtonProps={saveButtonProps}>
      <Form {...formProps} layout="vertical">
        <Form.Item label={'Name'} name={['name']} rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label={'a'} name={['a']} rules={[{ required: true }]}>
          <InputNumber />
        </Form.Item>
        <Form.Item label={'c'} name={['c']} rules={[{ required: true }]}>
          <InputNumber />
        </Form.Item>
        <Form.Item label={'capacity'} name={['capacity']} rules={[{ required: false }]}>
          <InputNumber />
        </Form.Item>
        <p>dd vector</p>
        <Form.List name="dd_vector">
          {(fields, { add, remove }) => (
            <>
              {fields.map(({ key, name, ...restField }) => (
                <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                  <Form.Item {...restField} name={[name, 'value']} rules={[{ required: true }]}>
                    <Input placeholder="dd vector" />
                  </Form.Item>
                  <Form.Item {...restField} name={[name, 'index']} rules={[{ required: true }]}>
                    <Input placeholder="index" />
                  </Form.Item>
                  <MinusCircleOutlined onClick={() => remove(name)} />
                </Space>
              ))}
              <Form.Item>
                <Button type="dashed" onClick={() => add()} icon={<PlusOutlined />}>
                  Add Child
                </Button>
              </Form.Item>
            </>
          )}
        </Form.List>
        <Form.Item label={'index'} name={['index']} rules={[{ required: true }]}>
          <InputNumber />
        </Form.Item>
      </Form>
    </Create>
  );
};

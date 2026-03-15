import { Show, TextField } from '@refinedev/antd';
import { useShow } from '@refinedev/core';
import { Space, Typography } from 'antd';

const { Title } = Typography;

export const ShipShow = () => {
  const {
    result: record,
    query: { isLoading },
  } = useShow({});

  return (
    <Show isLoading={isLoading}>
      <Title level={5}>{'ID'}</Title>
      <TextField value={record?.id} />
      <Title level={5}>{'Name'}</Title>
      <TextField value={record?.name} />
      <Title level={5}>{'a'}</Title>
      <TextField value={record?.a} />
      <Title level={5}>{'c'}</Title>
      <TextField value={record?.c} />
      <Title level={5}>{'capacity'}</Title>
      <TextField value={record?.capacity} />
      <Title level={5}>{'dd vector'}</Title>
      {record?.dd_vector &&
        (record?.dd_vector as { id: number; value: number }[]).map((v) => (
          <Space key={v.id} orientation="vertical" style={{ display: 'flex' }}>
            <TextField value={v.value} />
          </Space>
        ))}
      <Title level={5}>{'index'}</Title>
      <TextField value={record?.index} />
    </Show>
  );
};

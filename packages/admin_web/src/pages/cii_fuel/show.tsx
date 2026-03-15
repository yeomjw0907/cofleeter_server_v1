import { Show, TextField } from '@refinedev/antd';
import { useShow } from '@refinedev/core';
import { Typography } from 'antd';

const { Title } = Typography;

export const CIIFuelShow = () => {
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
      <Title level={5}>{'Cf CO2'}</Title>
      <TextField value={record?.cf_co2} />
      <Title level={5}>{'index'}</Title>
      <TextField value={record?.index} />
    </Show>
  );
};

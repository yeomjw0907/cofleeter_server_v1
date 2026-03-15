import { Show, TextField } from '@refinedev/antd';
import { useShow } from '@refinedev/core';
import { Typography } from 'antd';

const { Title } = Typography;

export const FuelShow = () => {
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
      <Title level={5}>{'Cf CH4'}</Title>
      <TextField value={record?.cf_ch4} />
      <Title level={5}>{'Cf N2O'}</Title>
      <TextField value={record?.cf_n2o} />
      <Title level={5}>{'WtW'}</Title>
      <TextField value={record?.wtw} />
      <Title level={5}>{'LCV'}</Title>
      <TextField value={record?.lcv} />
      <Title level={5}>{'Slip'}</Title>
      <TextField value={record?.slip} />
      <Title level={5}>{'index'}</Title>
      <TextField value={record?.index} />
    </Show>
  );
};

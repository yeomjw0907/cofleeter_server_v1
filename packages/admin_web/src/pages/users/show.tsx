import { BooleanField, DateField, Show, TextField } from '@refinedev/antd';
import { useShow } from '@refinedev/core';
import { Typography } from 'antd';
import { DATETIME_FORMAT } from '../../components';

const { Title } = Typography;

export const UserShow = () => {
  const {
    result: record,
    query: { isLoading },
  } = useShow({});

  return (
    <Show isLoading={isLoading}>
      <Title level={5}>{'ID'}</Title>
      <TextField value={record?.id} />
      <Title level={5}>{'Email'}</Title>
      <TextField value={record?.email} />
      <Title level={5}>{'First Name'}</Title>
      <TextField value={record?.first_name} />
      <Title level={5}>{'Last Name'}</Title>
      <TextField value={record?.last_name} />
      <Title level={5}>{'Phone Nnumber'}</Title>
      <TextField value={record?.phone_number} />
      <Title level={5}>{'Company Name'}</Title>
      <TextField value={record?.company_name} />
      <Title level={5}>{'Registered Timestamp'}</Title>
      <DateField value={record?.registered_timestamp} format={DATETIME_FORMAT} />
      <Title level={5}>{'Disabled'}</Title>
      <BooleanField value={record?.disabled} />
    </Show>
  );
};

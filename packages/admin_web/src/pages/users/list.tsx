import { BooleanField, DateField, DeleteButton, EditButton, List, ShowButton, useTable } from '@refinedev/antd';
import { type BaseRecord } from '@refinedev/core';
import { Space, Table } from 'antd';
import { DATETIME_FORMAT } from '../../components';

export const UserList = () => {
  const { tableProps } = useTable({ syncWithLocation: true });
  return (
    <List>
      <Table {...tableProps} rowKey="id">
        <Table.Column dataIndex="email" title={'Email'} />
        <Table.Column dataIndex="first_name" title={'First Name'} />
        <Table.Column dataIndex="last_name" title={'Last Name'} />
        <Table.Column dataIndex="phone_number" title={'Phone Number'} />
        <Table.Column dataIndex="company_name" title={'Company Name'} />
        <Table.Column
          dataIndex={'registered_timestamp'}
          title={'Registered Timestamp'}
          render={(value: string) => <DateField value={value} format={DATETIME_FORMAT} />}
        />
        <Table.Column
          dataIndex={'disabled'}
          title={'Disabled'}
          render={(value: string) => <BooleanField value={value} />}
        />
        <Table.Column
          title={'Actions'}
          dataIndex="actions"
          render={(_, record: BaseRecord) => (
            <Space>
              <EditButton hideText size="small" recordItemId={record.id} />
              <ShowButton hideText size="small" recordItemId={record.id} />
              <DeleteButton disabled={!record.disabled} hideText size="small" recordItemId={record.id} />
            </Space>
          )}
        />
      </Table>
    </List>
  );
};

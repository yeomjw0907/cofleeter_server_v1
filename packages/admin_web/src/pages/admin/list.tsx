import { DeleteButton, EditButton, List, useTable } from '@refinedev/antd';
import { type BaseRecord, useGetIdentity } from '@refinedev/core';
import { Space, Table } from 'antd';

export const AdminList = () => {
  const { tableProps } = useTable({ syncWithLocation: true });
  const { data: user } = useGetIdentity();

  return (
    <List>
      <Table {...tableProps} rowKey="id">
        <Table.Column dataIndex="username" title={'Email'} />
        <Table.Column
          title={'Actions'}
          dataIndex="actions"
          render={(_, record: BaseRecord) => (
            <Space>
              <EditButton hideText size="small" recordItemId={record.id} />
              <DeleteButton
                disabled={record.username === user.username}
                hideText
                size="small"
                recordItemId={record.id}
              />
            </Space>
          )}
        />
      </Table>
    </List>
  );
};

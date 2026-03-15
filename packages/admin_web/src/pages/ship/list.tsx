import { DeleteButton, EditButton, List, ShowButton, useTable } from '@refinedev/antd';
import { BaseRecord } from '@refinedev/core';
import { Space, Table } from 'antd';

export const ShipList = () => {
  const { tableProps } = useTable({ syncWithLocation: true });
  return (
    <List>
      <Table {...tableProps} rowKey="id">
        <Table.Column dataIndex="name" title={'Name'} />
        <Table.Column dataIndex="a" title={'a'} />
        <Table.Column dataIndex="c" title={'c'} />
        <Table.Column dataIndex="capacity" title={'capacity'} />
        <Table.Column dataIndex="index" title={'index'} />
        <Table.Column
          title={'Actions'}
          dataIndex="actions"
          render={(_, record: BaseRecord) => (
            <Space>
              <EditButton hideText size="small" recordItemId={record.id} />
              <ShowButton hideText size="small" recordItemId={record.id} />
              <DeleteButton hideText size="small" recordItemId={record.id} />
            </Space>
          )}
        />
      </Table>
    </List>
  );
};

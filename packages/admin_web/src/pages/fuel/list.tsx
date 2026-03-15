import { DeleteButton, EditButton, List, ShowButton, useTable } from '@refinedev/antd';
import { BaseRecord } from '@refinedev/core';
import { Space, Table } from 'antd';

export const FuelList = () => {
  const { tableProps } = useTable({ syncWithLocation: true });
  return (
    <List>
      <Table {...tableProps} rowKey="id">
        <Table.Column dataIndex="name" title={'Name'} />
        <Table.Column dataIndex="cf_co2" title={'Cf CO2'} />
        <Table.Column dataIndex="cf_ch4" title={'Cf CH4'} />
        <Table.Column dataIndex="cf_n2o" title={'Cf NO2'} />
        <Table.Column dataIndex="wtw" title={'WtW'} />
        <Table.Column dataIndex="lcv" title={'LCV'} />
        <Table.Column dataIndex="slip" title={'Slip'} />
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

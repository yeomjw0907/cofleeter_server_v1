import { Body, Controller, Inject, Post } from '@nestjs/common';
import { ADMIN_CHANNEL, ERROR_CODE, Ship } from 'common';
import {
  CreateBody,
  DeleteBody,
  DeleteResponse,
  GetListBody,
  GetListResponse,
  GetManyBody,
  GetManyResponse,
  GetOneBody,
  GetOneResponse,
  UpdateBody,
  UpdateResponse,
} from '../common/common.dto.js';
import { CommonService } from '../common/common.service.js';

@Controller('ship')
export class ShipController {
  constructor(@Inject(ADMIN_CHANNEL.SHIP) private readonly commonService: CommonService<Ship>) {}

  @Post('get_list')
  async getList(@Body() body: GetListBody): Promise<GetListResponse<Ship>> {
    const { data, totalCount } = await this.commonService.getList(
      body.offset,
      body.limit,
      [{ field: 'index', order: 'asc' }, ...body.sorters],
      body.filters,
    );
    return {
      error: ERROR_CODE.OK,
      data: data.toSorted(({ index: a }, { index: b }) => a - b),
      total_count: totalCount,
    };
  }

  @Post('get_one')
  async getOne(@Body() body: GetOneBody): Promise<GetOneResponse<Ship>> {
    const id = Number(body.id);
    const data = await this.commonService.getOne(id);
    return {
      error: ERROR_CODE.OK,
      data: { ...data, dd_vector: data.dd_vector.toSorted(({ index: a }, { index: b }) => a - b) },
    };
  }

  @Post('get_many')
  async getMany(@Body() body: GetManyBody): Promise<GetManyResponse<Ship>> {
    const ids = body.ids.map(Number);
    const data = await this.commonService.getMany(ids);
    return {
      error: ERROR_CODE.OK,
      data: data.map((d) => ({ ...d, dd_vector: d.dd_vector.toSorted(({ index: a }, { index: b }) => a - b) })),
    };
  }

  @Post('create')
  async create(@Body() body: CreateBody<Ship>): Promise<UpdateResponse<Ship>> {
    const createData = body.data;
    const createdData = await this.commonService.create(createData);
    return { error: ERROR_CODE.OK, data: createdData };
  }

  @Post('update')
  async update(@Body() body: UpdateBody<Ship>): Promise<UpdateResponse<Ship>> {
    const updateData = body.data;
    const id = Number(body.id);
    const updatedData = await this.commonService.update(id, updateData, ['id']);
    return { error: ERROR_CODE.OK, data: updatedData };
  }

  @Post('delete')
  async delete(@Body() body: DeleteBody): Promise<DeleteResponse<Ship>> {
    const id = Number(body.id);
    const deletedData = await this.commonService.delete(id);
    return { error: ERROR_CODE.OK, data: deletedData };
  }
}

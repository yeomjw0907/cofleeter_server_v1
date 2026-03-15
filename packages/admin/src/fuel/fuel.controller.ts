import { Body, Controller, Inject, Post } from '@nestjs/common';
import { ADMIN_CHANNEL, ERROR_CODE, Fuel } from 'common';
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

@Controller('fuel')
export class FuelController {
  constructor(@Inject(ADMIN_CHANNEL.FUEL) private readonly commonService: CommonService<Fuel>) {}

  @Post('get_list')
  async getList(@Body() body: GetListBody): Promise<GetListResponse<Fuel>> {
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
  async getOne(@Body() body: GetOneBody): Promise<GetOneResponse<Fuel>> {
    const id = Number(body.id);
    const data = await this.commonService.getOne(id);
    return { error: ERROR_CODE.OK, data: data };
  }

  @Post('get_many')
  async getMany(@Body() body: GetManyBody): Promise<GetManyResponse<Fuel>> {
    const ids = body.ids.map(Number);
    const data = await this.commonService.getMany(ids);
    return { error: ERROR_CODE.OK, data };
  }

  @Post('create')
  async create(@Body() body: CreateBody<Fuel>): Promise<UpdateResponse<Fuel>> {
    const createData = body.data;
    const createdData = await this.commonService.create(createData);
    return { error: ERROR_CODE.OK, data: createdData };
  }

  @Post('update')
  async update(@Body() body: UpdateBody<Fuel>): Promise<UpdateResponse<Fuel>> {
    const updateData = body.data;
    const id = Number(body.id);
    const updatedData = await this.commonService.update(id, updateData, ['id']);
    return { error: ERROR_CODE.OK, data: updatedData };
  }

  @Post('delete')
  async delete(@Body() body: DeleteBody): Promise<DeleteResponse<Fuel>> {
    const id = Number(body.id);
    const deletedData = await this.commonService.delete(id);
    return { error: ERROR_CODE.OK, data: deletedData };
  }
}

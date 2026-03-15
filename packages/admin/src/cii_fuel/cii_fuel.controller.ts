import { Body, Controller, Inject, Post } from '@nestjs/common';
import { ADMIN_CHANNEL, CIIFuel, ERROR_CODE } from 'common';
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

@Controller('cii_fuel')
export class CIIFuelController {
  constructor(@Inject(ADMIN_CHANNEL.CII_FUEL) private readonly commonService: CommonService<CIIFuel>) {}

  @Post('get_list')
  async getList(@Body() body: GetListBody): Promise<GetListResponse<CIIFuel>> {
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
  async getOne(@Body() body: GetOneBody): Promise<GetOneResponse<CIIFuel>> {
    const id = Number(body.id);
    const data = await this.commonService.getOne(id);
    return { error: ERROR_CODE.OK, data: data };
  }

  @Post('get_many')
  async getMany(@Body() body: GetManyBody): Promise<GetManyResponse<CIIFuel>> {
    const ids = body.ids.map(Number);
    const data = await this.commonService.getMany(ids);
    return { error: ERROR_CODE.OK, data };
  }

  @Post('create')
  async create(@Body() body: CreateBody<CIIFuel>): Promise<UpdateResponse<CIIFuel>> {
    const createData = body.data;
    const createdData = await this.commonService.create(createData);
    return { error: ERROR_CODE.OK, data: createdData };
  }

  @Post('update')
  async update(@Body() body: UpdateBody<CIIFuel>): Promise<UpdateResponse<CIIFuel>> {
    const updateData = body.data;
    const id = Number(body.id);
    const updatedData = await this.commonService.update(id, updateData, ['id']);
    return { error: ERROR_CODE.OK, data: updatedData };
  }

  @Post('delete')
  async delete(@Body() body: DeleteBody): Promise<DeleteResponse<CIIFuel>> {
    const id = Number(body.id);
    const deletedData = await this.commonService.delete(id);
    return { error: ERROR_CODE.OK, data: deletedData };
  }
}

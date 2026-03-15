import { Body, Controller, Inject, Post } from '@nestjs/common';
import argon2 from 'argon2';
import { ADMIN_CHANNEL, Admin, ERROR_CODE } from 'common';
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

@Controller('admin')
export class AdminController {
  constructor(@Inject(ADMIN_CHANNEL.ADMIN) private readonly commonService: CommonService<Admin>) {}

  @Post('get_list')
  async getList(@Body() body: GetListBody): Promise<GetListResponse<Admin>> {
    const { data, totalCount } = await this.commonService.getList(body.offset, body.limit, body.sorters, body.filters);
    return { error: ERROR_CODE.OK, data, total_count: totalCount };
  }

  @Post('get_one')
  async getOne(@Body() body: GetOneBody): Promise<GetOneResponse<Admin>> {
    const id = Number(body.id);
    const data = await this.commonService.getOne(id);
    return { error: ERROR_CODE.OK, data: data };
  }

  @Post('get_many')
  async getMany(@Body() body: GetManyBody): Promise<GetManyResponse<Admin>> {
    const ids = body.ids.map(Number);
    const data = await this.commonService.getMany(ids);
    return { error: ERROR_CODE.OK, data };
  }

  @Post('create')
  async create(@Body() body: CreateBody<Admin>): Promise<UpdateResponse<Admin>> {
    const createData = body.data;
    const hashedPassword = await argon2.hash(createData.password);
    const createdData = await this.commonService.create({ ...createData, password: hashedPassword });
    return { error: ERROR_CODE.OK, data: createdData };
  }

  @Post('update')
  async update(@Body() body: UpdateBody<Admin>): Promise<UpdateResponse<Admin>> {
    const updateData = body.data;
    const id = Number(body.id);
    const updatedData = await this.commonService.update(
      id,
      updateData.password ? { ...updateData, password: await argon2.hash(updateData.password) } : updateData,
      ['id'],
    );
    return { error: ERROR_CODE.OK, data: updatedData };
  }

  @Post('delete')
  async delete(@Body() body: DeleteBody): Promise<DeleteResponse<Admin>> {
    const id = Number(body.id);
    const deletedData = await this.commonService.delete(id);
    return { error: ERROR_CODE.OK, data: deletedData };
  }
}

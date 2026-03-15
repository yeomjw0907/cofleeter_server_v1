import { Body, Controller, Inject, Post } from '@nestjs/common';
import { ADMIN_CHANNEL, ClientError, ERROR_CODE, User } from 'common';
import {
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
import { UserService } from './user.service.js';

@Controller('user')
export class UserController {
  constructor(
    @Inject(ADMIN_CHANNEL.USER) private readonly commonService: CommonService<User>,
    private readonly userService: UserService,
  ) {}

  @Post('get_list')
  async getList(@Body() body: GetListBody): Promise<GetListResponse<User>> {
    const { data, totalCount } = await this.commonService.getList(body.offset, body.limit, body.sorters, body.filters);
    return { error: ERROR_CODE.OK, data, total_count: totalCount };
  }

  @Post('get_one')
  async getOne(@Body() body: GetOneBody): Promise<GetOneResponse<User>> {
    const id = Number(body.id);
    const data = await this.commonService.getOne(id);
    return { error: ERROR_CODE.OK, data: data };
  }

  @Post('get_many')
  async getMany(@Body() body: GetManyBody): Promise<GetManyResponse<User>> {
    const ids = body.ids.map(Number);
    const data = await this.commonService.getMany(ids);
    return { error: ERROR_CODE.OK, data };
  }

  @Post('update')
  async update(@Body() body: UpdateBody<User>): Promise<UpdateResponse<User>> {
    const updateData = body.data;
    const id = Number(body.id);
    const updatedData = await this.commonService.update(id, updateData, ['id', 'password']);
    return { error: ERROR_CODE.OK, data: updatedData };
  }

  @Post('delete')
  async delete(@Body() body: DeleteBody): Promise<DeleteResponse<User>> {
    const id = Number(body.id);
    const disabled = await this.userService.checkDisabled(id);
    if (!disabled) {
      throw new ClientError('user not disabled', ERROR_CODE.USER_NOT_DISABLED);
    }
    const deletedData = await this.commonService.delete(id);
    return { error: ERROR_CODE.OK, data: deletedData };
  }
}

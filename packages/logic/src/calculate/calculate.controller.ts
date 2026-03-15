import { Body, Controller, Post } from '@nestjs/common';
import { ApiResponse } from '@nestjs/swagger';
import { ERROR_CODE, IsPublic } from 'common';
import {
  CalculateCIIRequest,
  CalculateCIIResponse,
  CalculateEU_ETSResponse,
  CalculateFuelEU_MaritimeResponse,
  CalculateRequest,
  GetTypesRequest,
  GetTypesResponse,
} from './calculate.dto.js';
import { CalculateService } from './calculate.service.js';

@Controller({ path: 'calculate', version: '1' })
export class CalculateController {
  constructor(private readonly calculateService: CalculateService) {}

  @IsPublic()
  @Post('get_fuel_types')
  @ApiResponse({ type: GetTypesResponse })
  async getFuelTypes(@Body() _body: GetTypesRequest): Promise<GetTypesResponse> {
    const types = await this.calculateService.getFuelTypes();
    return { error: ERROR_CODE.OK, types };
  }

  @IsPublic()
  @Post('get_CII_fuel_types')
  @ApiResponse({ type: GetTypesResponse })
  async getCIIFuelTypes(@Body() _body: GetTypesRequest): Promise<GetTypesResponse> {
    const types = await this.calculateService.getCIIFuelTypes();
    return { error: ERROR_CODE.OK, types };
  }

  @IsPublic()
  @Post('get_ship_types')
  @ApiResponse({ type: GetTypesResponse })
  async getShipTypes(@Body() _body: GetTypesRequest): Promise<GetTypesResponse> {
    const types = await this.calculateService.getShipTypes();
    return { error: ERROR_CODE.OK, types };
  }

  @IsPublic()
  @Post('CII')
  @ApiResponse({ type: CalculateCIIResponse })
  async CII(@Body() body: CalculateCIIRequest): Promise<CalculateCIIResponse> {
    const result = await this.calculateService.calculateCII(body.ship_type, body.weight, body.distance, body.fuels);
    return { error: ERROR_CODE.OK, ...result };
  }

  @IsPublic()
  @Post('EU_ETS')
  @ApiResponse({ type: CalculateEU_ETSResponse })
  async EuETS(@Body() body: CalculateRequest): Promise<CalculateEU_ETSResponse> {
    const result = await this.calculateService.calculateEU_ETS(body.fuels);
    return { error: ERROR_CODE.OK, EU_ETS: result };
  }

  @IsPublic()
  @Post('FuelEU_Maritime')
  @ApiResponse({ type: CalculateFuelEU_MaritimeResponse })
  async FuelEU_Maritime(@Body() body: CalculateRequest): Promise<CalculateFuelEU_MaritimeResponse> {
    const { penalties, actualGHGIE } = await this.calculateService.calculateFuelEUMaritime(body.fuels);
    return { error: ERROR_CODE.OK, actual_GHGIE: actualGHGIE, penalties };
  }
}

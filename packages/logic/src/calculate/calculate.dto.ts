import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsNumber, IsOptional, IsString, ValidateNested } from 'class-validator';
import { BaseResponse } from 'common';

export class GetTypesRequest {}

export class TypeResponse {
  @ApiProperty()
  readonly id: number;
  @ApiProperty()
  readonly name: string;
}
export class GetTypesResponse extends BaseResponse {
  @ApiProperty({ type: [TypeResponse] })
  readonly types: TypeResponse[];
}

export class CIIFuelConsumption {
  @IsInt()
  @ApiProperty()
  readonly fuel_type: number;
  @IsNumber()
  @ApiProperty()
  readonly consumption: number;
  @IsNumber()
  @ApiProperty({ required: false })
  @IsOptional()
  readonly cf?: number;
}

export class CalculateCIIRequest {
  @IsInt()
  @ApiProperty()
  readonly ship_type: number;
  @IsNumber()
  @ApiProperty()
  readonly weight: number;
  @IsNumber()
  @ApiProperty()
  readonly distance: number;
  @ApiProperty({ type: [CIIFuelConsumption] })
  @ValidateNested()
  @Type(() => CIIFuelConsumption)
  readonly fuels: CIIFuelConsumption[];
}

export class RequiredCII {
  @ApiProperty()
  readonly year: number;
  @ApiProperty()
  readonly required_CII: number;
}

export class CalculateCIIResponse extends BaseResponse {
  @ApiProperty({ type: [RequiredCII] })
  readonly required_CIIs: RequiredCII[];
  @ApiProperty()
  readonly attained_CII: number;
  @ApiProperty({ type: [Number] })
  readonly dd_vector: number[];
}

export class FuelConsumption {
  @IsString()
  @ApiProperty()
  readonly machinery: string;
  @IsInt()
  @ApiProperty()
  readonly fuel_type: number;
  @IsNumber()
  @ApiProperty()
  readonly intra_eu_consumption: number;
  @IsNumber()
  @ApiProperty()
  readonly extra_eu_consumption: number;
}

export class CalculateRequest {
  @ApiProperty({ type: [FuelConsumption] })
  @ValidateNested()
  @Type(() => FuelConsumption)
  readonly fuels: FuelConsumption[];
}

export class EU_ETS {
  @ApiProperty()
  readonly year: number;
  @ApiProperty()
  readonly CO2EQ_ton: number;
  @ApiProperty()
  readonly Cost_Euro: number;
  @ApiProperty()
  readonly Cost_USD: number;
}

export class CalculateEU_ETSResponse extends BaseResponse {
  @ApiProperty({ type: [EU_ETS] })
  readonly EU_ETS: EU_ETS[];
}

export class FuelEUMaritimePanelty {
  @ApiProperty()
  readonly year: number;
  @ApiProperty()
  readonly target_GHGIE: number;
  @ApiProperty()
  readonly compliance_balance: number;
  @ApiProperty()
  readonly penalty_Euro: number;
  @ApiProperty()
  readonly penalty_USD: number;
}

export class CalculateFuelEU_MaritimeResponse extends BaseResponse {
  @ApiProperty()
  readonly actual_GHGIE: number;
  @ApiProperty({ type: [FuelEUMaritimePanelty] })
  readonly penalties: FuelEUMaritimePanelty[];
}

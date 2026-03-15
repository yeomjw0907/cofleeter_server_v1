import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  CII_OTHER_FUEL_TYPE,
  CIIFuel,
  ClientError,
  ERROR_CODE,
  EUA_COST,
  EUR_TO_USD,
  Fuel,
  GWP100,
  REDUCTION_FACTOR,
  Ship,
  TARGET_GHGIE,
} from 'common';
import { In, Repository } from 'typeorm';
import { EU_ETS, FuelConsumption, FuelEUMaritimePanelty } from './calculate.dto.js';

@Injectable()
export class CalculateService {
  constructor(
    @InjectRepository(Fuel) private readonly fuelRepository: Repository<Fuel>,
    @InjectRepository(CIIFuel) private readonly ciiFuelRepository: Repository<CIIFuel>,
    @InjectRepository(Ship) private readonly shipRepository: Repository<Ship>,
  ) {}

  async calculateFuelEUMaritime(
    fuels: FuelConsumption[],
  ): Promise<{ penalties: FuelEUMaritimePanelty[]; actualGHGIE: number }> {
    const fuelValues = await this.fuelRepository.findBy({ id: In(fuels.map(({ fuel_type }) => fuel_type)) });
    const fuelsWithValue = fuels.map((fuel) => {
      const fuelValue = fuelValues.find(({ id }) => id === fuel.fuel_type);
      if (fuelValue === undefined) {
        throw new ClientError('no fuel type', ERROR_CODE.NO_FUEL_TYPE);
      }
      return { ...fuel, ...fuelValue };
    });

    const penaltyEnergy = fuelsWithValue.reduce(
      (acc, cur) => acc + cur.lcv * (cur.intra_eu_consumption + cur.extra_eu_consumption * 0.5) * 1_000_000,
      0,
    );
    const actualGHGIE =
      fuelsWithValue
        .toSorted((a, b) => a.wtw - b.wtw)
        .map((v) => ({
          WtW: v.wtw,
          energy: v.lcv * (v.intra_eu_consumption + v.extra_eu_consumption) * 1_000_000,
        }))
        .reduce(
          ({ penaltyEnergy, gCO2 }, cur) => {
            if (penaltyEnergy - cur.energy > 0) {
              return { penaltyEnergy: penaltyEnergy - cur.energy, gCO2: gCO2 + cur.energy * cur.WtW };
            } else {
              return { penaltyEnergy: 0, gCO2: gCO2 + penaltyEnergy * cur.WtW };
            }
          },
          { penaltyEnergy, gCO2: 0 },
        ).gCO2 / penaltyEnergy;

    const penalties: FuelEUMaritimePanelty[] = TARGET_GHGIE.map(({ year, value }) => {
      const complianceBalance = (parseFloat(actualGHGIE.toFixed(2)) - value) * penaltyEnergy;
      const penaltyEuro = (complianceBalance / (82.68 * 41000)) * 2400; // ??
      return {
        year,
        target_GHGIE: value,
        compliance_balance: complianceBalance,
        penalty_Euro: penaltyEuro,
        penalty_USD: penaltyEuro * EUR_TO_USD,
      };
    });
    return { penalties, actualGHGIE };
  }

  async calculateEU_ETS(fuels: FuelConsumption[]): Promise<EU_ETS[]> {
    const fuelValues = await this.fuelRepository.findBy({ id: In(fuels.map(({ fuel_type }) => fuel_type)) });
    const fuelsWithValue = fuels.map((fuel) => {
      const fuelValue = fuelValues.find(({ id }) => id === fuel.fuel_type);
      if (fuelValue === undefined) {
        throw new ClientError('no fuel type', ERROR_CODE.NO_FUEL_TYPE);
      }
      return { ...fuel, ...fuelValue };
    });

    const co2 = fuelsWithValue.reduce(
      (acc, cur) =>
        acc + cur.cf_co2 * (cur.intra_eu_consumption + cur.extra_eu_consumption * 0.5) * (1 - cur.slip / 100),
      0,
    );
    const ch4 = fuelsWithValue.reduce(
      (acc, cur) =>
        acc +
        cur.cf_ch4 * (cur.intra_eu_consumption + cur.extra_eu_consumption * 0.5) * (1 - cur.slip / 100) +
        (cur.slip * (cur.intra_eu_consumption + cur.extra_eu_consumption * 0.5)) / 100,
      0,
    );
    const n2o = fuelsWithValue.reduce(
      (acc, cur) =>
        acc + cur.cf_n2o * (cur.intra_eu_consumption + cur.extra_eu_consumption * 0.5) * (1 - cur.slip / 100),
      0,
    );
    return [
      this.convert(2024, co2 * 0.4),
      this.convert(2025, co2 * 0.7),
      this.convert(2026, co2 * GWP100.CO2 + ch4 * GWP100.CH4 + n2o * GWP100.N2O),
    ];
  }
  private convert(year: number, co2eq: number): EU_ETS {
    return { year, CO2EQ_ton: co2eq, Cost_Euro: co2eq * EUA_COST, Cost_USD: co2eq * EUA_COST * EUR_TO_USD };
  }

  async calculateCII(
    shipType: number,
    weight: number,
    distance: number,
    fuels: { fuel_type: number; consumption: number; cf?: number }[],
  ) {
    if (weight === 0 || distance === 0) {
      throw new ClientError('divide by 0', ERROR_CODE.DIVIDE_BY_ZERO);
    }
    const ship = await this.shipRepository.findOneBy({ id: shipType });
    if (ship === null) {
      throw new ClientError('no ship type', ERROR_CODE.NO_SHIP_TYPE);
    }
    const baseRequiredCII = ship.a * (ship.capacity || weight) ** -ship.c;
    const requiredCIIs = REDUCTION_FACTOR.map(({ year, factor }) => ({
      year,
      required_CII: baseRequiredCII * (1 - factor / 100),
    }));

    const fuelValues = await this.ciiFuelRepository.findBy({ id: In(fuels.map(({ fuel_type }) => fuel_type)) });
    const co2 = fuels.reduce((acc, cur) => {
      const cf =
        cur.cf !== undefined
          ? cur.cf
          : cur.fuel_type !== CII_OTHER_FUEL_TYPE
            ? fuelValues.find(({ id }) => id === cur.fuel_type)?.cf_co2
            : undefined;
      if (cf === undefined) {
        throw new ClientError('wrong cii type', ERROR_CODE.CLIENT_ERROR);
      }
      return cf * cur.consumption + acc;
    }, 0);
    const attainedCII = (1_000_000 * co2) / (weight * distance);
    return {
      required_CIIs: requiredCIIs,
      attained_CII: attainedCII,
      dd_vector: ship.dd_vector.toSorted(({ index: a }, { index: b }) => a - b).map(({ value }) => value),
    };
  }

  async getShipTypes(): Promise<{ id: number; name: string }[]> {
    const shipTypes = await this.shipRepository.find({ order: { index: 'asc' }, loadEagerRelations: false });
    return shipTypes.map(({ id, name }) => ({ id, name }));
  }
  async getFuelTypes(): Promise<{ id: number; name: string }[]> {
    const fuelTypes = await this.fuelRepository.find({ order: { index: 'asc' } });
    return fuelTypes.map(({ id, name }) => ({ id, name }));
  }
  async getCIIFuelTypes(): Promise<{ id: number; name: string }[]> {
    const fuelTypes = await this.ciiFuelRepository.find({ order: { index: 'asc' } });
    return fuelTypes.map(({ id, name }) => ({ id, name }));
  }
}

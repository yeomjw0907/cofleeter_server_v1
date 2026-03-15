import { Column, Entity, Generated, PrimaryColumn } from 'typeorm';
import { numberTransformer } from './transformer.js';

@Entity()
export class Fuel {
  @Generated()
  @PrimaryColumn({ type: 'bigint', unsigned: true, transformer: numberTransformer })
  readonly id: number;
  @Column()
  readonly name: string;
  @Column({ type: 'double' })
  readonly cf_co2: number;
  @Column({ type: 'double' })
  readonly cf_ch4: number;
  @Column({ type: 'double' })
  readonly cf_n2o: number;
  @Column({ type: 'double' })
  readonly wtw: number;
  @Column({ type: 'double' })
  readonly lcv: number;
  @Column({ type: 'double' })
  readonly slip: number;
  @Column()
  readonly index: number;
}

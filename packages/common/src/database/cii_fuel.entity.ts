import { Column, Entity, Generated, PrimaryColumn } from 'typeorm';
import { numberTransformer } from './transformer.js';

@Entity()
export class CIIFuel {
  @Generated()
  @PrimaryColumn({ type: 'bigint', unsigned: true, transformer: numberTransformer })
  readonly id: number;
  @Column()
  readonly name: string;
  @Column({ type: 'double' })
  readonly cf_co2: number;
  @Column()
  readonly index: number;
}

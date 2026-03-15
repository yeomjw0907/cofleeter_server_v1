import { Column, Entity, Generated, Index, PrimaryColumn } from 'typeorm';
import { numberTransformer } from './transformer.js';

@Entity()
export class Admin {
  @Generated()
  @PrimaryColumn({ type: 'bigint', unsigned: true, transformer: numberTransformer })
  readonly id: number;
  @Index({ unique: true })
  @Column()
  readonly username: string;
  @Column()
  readonly password: string;
}

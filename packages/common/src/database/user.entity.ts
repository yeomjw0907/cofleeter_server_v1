import { Column, Entity, Generated, Index, PrimaryColumn } from 'typeorm';
import { numberTransformer } from './transformer.js';

@Entity()
export class User {
  @Generated()
  @PrimaryColumn({ type: 'bigint', unsigned: true, transformer: numberTransformer })
  readonly id: number;
  @Index({ unique: true })
  @Column()
  readonly email: string;

  @Column()
  readonly first_name: string;
  @Column()
  readonly last_name: string;

  @Column()
  readonly phone_number: string;
  @Column()
  readonly company_name: string;

  @Column()
  readonly password: string;

  @Column({ type: 'bigint', unsigned: true, transformer: numberTransformer })
  readonly registered_timestamp: number;

  @Column()
  readonly disabled: boolean;
}

import { Column, Entity, Generated, OneToMany, PrimaryColumn } from 'typeorm';
import { DDVector } from './dd_vector.entity.js';
import { nullableNumberTransformer, numberTransformer } from './transformer.js';

@Entity()
export class Ship {
  @Generated()
  @PrimaryColumn({ type: 'bigint', unsigned: true, transformer: numberTransformer })
  readonly id: number;
  @Column()
  readonly name: string;
  @Column({ type: 'double' })
  readonly a: number;
  @Column({ type: 'double' })
  readonly c: number;
  @Column({ type: 'bigint', unsigned: true, transformer: nullableNumberTransformer, nullable: true })
  readonly capacity: number | null;
  @Column()
  readonly index: number;

  @OneToMany(
    () => DDVector,
    (ddVector) => ddVector.ship,
    { cascade: true, eager: true },
  )
  readonly dd_vector: DDVector[];
}

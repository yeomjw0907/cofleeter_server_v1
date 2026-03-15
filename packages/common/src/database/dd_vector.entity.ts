import { Column, Entity, Generated, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm';
import { Ship } from './ship.entity.js';
import { numberTransformer } from './transformer.js';

@Entity()
export class DDVector {
  @Generated()
  @PrimaryColumn({ type: 'bigint', unsigned: true, transformer: numberTransformer })
  readonly id: number;
  @Column({ type: 'double' })
  readonly value: number;
  @Column()
  readonly index: number;

  @ManyToOne(
    () => Ship,
    (ship) => ship.dd_vector,
    { onUpdate: 'CASCADE', onDelete: 'CASCADE', orphanedRowAction: 'delete' },
  )
  @JoinColumn({ name: 'ship_id' })
  readonly ship: Ship;
}

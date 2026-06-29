import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('attendance')
export class Attendance {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true }) // allows NULL in existing rows
  roll_no: string;

  @Column({ nullable: true }) // allows NULL in existing rows
  name: string;

  @Column({ nullable: true }) // allows NULL in existing rows
  status: string;
}

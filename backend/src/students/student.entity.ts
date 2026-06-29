import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('students')
export class Student {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  roll_no: string;

  @Column({ nullable: true })
  name: string;

  @Column({ nullable: true })
  department: string;

  @Column({ nullable: true })  // <-- updated
  phone: string;

  @Column({ nullable: true })  // optional for now
  dob: string;

  @Column({ nullable: true })  // optional for now
  address: string;
}

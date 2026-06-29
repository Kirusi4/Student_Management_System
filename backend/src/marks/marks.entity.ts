import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('marks')
export class Marks {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  student_id: number;

  @Column({ nullable: true })
  name: string;

  @Column({ nullable: true })
  tamil: number;

  @Column({ nullable: true })
  english: number;

  @Column({ nullable: true })
  maths: number;

  @Column({ nullable: true })
  science: number;

  @Column({ nullable: true })
  social: number;

  @Column({ nullable: true })
  total: number;

  @Column({ nullable: true })
  grade: string;

  @Column({ nullable: true })
  result: string;
}

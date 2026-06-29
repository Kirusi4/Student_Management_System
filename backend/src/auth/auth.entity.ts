import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  // Make email unique and nullable for existing rows
  @Column({ unique: true, nullable: true })
  email: string;

  @Column({ nullable: true })
  password: string;

  // Make username and name optional (nullable)
  @Column({ nullable: true })
  username: string;

  @Column({ nullable: true })
  name: string;
}

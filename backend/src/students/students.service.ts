import { Injectable, ConflictException, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from './student.entity';

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private repo: Repository<Student>,
  ) { }

  async create(data: any) {
    const existing = await this.repo.findOne({ where: { roll_no: data.roll_no } });
    if (existing) {
      throw new ConflictException('Roll number already exists');
    }
    return this.repo.save(data);
  }

  async update(id: number, data: any) {
    const existing = await this.repo.findOne({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Student not found');
    }
    return this.repo.save({ ...existing, ...data });
  }

  findAll() {
    return this.repo.find();
  }

  remove(id: number) {
    return this.repo.delete(id);
  }
}

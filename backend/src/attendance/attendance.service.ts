import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Attendance } from './attendance.entity';

@Injectable()
export class AttendanceService {
  constructor(
    @InjectRepository(Attendance)
    private repo: Repository<Attendance>,
  ) { }

  async create(data: any) {
    const rollNo = String(data.roll_no).trim();
    const existing = await this.repo.findOne({ where: { roll_no: rollNo } });

    if (existing) {
      throw new ConflictException('Attendance already marked for this roll number');
    }

    return this.repo.save({ ...data, roll_no: rollNo });
  }

  async update(id: number, data: any) {
    await this.repo.update(id, data);
    return this.repo.findOne({ where: { id } });
  }

  async findAll() {
    return this.repo.find();
  }

  async remove(id: number) {
    return this.repo.delete(id);
  }
}

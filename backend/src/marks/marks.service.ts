import { Injectable, BadRequestException, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Marks } from './marks.entity';

@Injectable()
export class MarksService {
  constructor(
    @InjectRepository(Marks)
    private repo: Repository<Marks>,
  ) { }

  private calculate(data: any) {
    const { tamil, english, maths, science, social } = data;
    const total = Number(tamil) + Number(english) + Number(maths) + Number(science) + Number(social);
    let grade = 'C';
    let result = 'Pass';

    if (total >= 450) grade = 'A';
    else if (total >= 350) grade = 'B';

    if (tamil < 35 || english < 35 || maths < 35 || science < 35 || social < 35) {
      result = 'Fail';
    }

    return { total, grade, result };
  }

  async create(data: any) {
    const { student_id, tamil, english, maths, science, social } = data;

    // Check if marks already exist for this student_id
    const existing = await this.repo.findOne({ where: { student_id } });
    if (existing) {
      throw new ConflictException('Marks already entered for this student ID');
    }

    if (tamil > 100 || english > 100 || maths > 100 || science > 100 || social > 100) {
      throw new BadRequestException('Marks cannot exceed 100');
    }

    const { total, grade, result } = this.calculate(data);
    return this.repo.save({ ...data, total, grade, result });
  }

  async update(id: number, data: any) {
    const existing = await this.repo.findOne({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Marks record not found');
    }

    const { tamil, english, maths, science, social } = data;
    if (tamil > 100 || english > 100 || maths > 100 || science > 100 || social > 100) {
      throw new BadRequestException('Marks cannot exceed 100');
    }

    const updatedData = { ...existing, ...data };
    const { total, grade, result } = this.calculate(updatedData);

    return this.repo.save({ ...updatedData, total, grade, result });
  }

  findAll() {
    return this.repo.find();
  }

  remove(id: number) {
    return this.repo.delete(id);
  }
}

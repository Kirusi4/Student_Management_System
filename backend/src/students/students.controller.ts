import { Controller, Get, Post, Body, Delete, Param, Put, UseGuards } from '@nestjs/common';
import { StudentsService } from './students.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('students')
@UseGuards(JwtAuthGuard)
export class StudentsController {
  constructor(private service: StudentsService) { }

  @Post()
  addStudent(@Body() data: any) {
    return this.service.create(data);
  }

  @Get()
  getAll() {
    return this.service.findAll();
  }

  @Delete(':id')
  deleteStudent(@Param('id') id: number) {
    return this.service.remove(id);
  }

  @Put(':id')
  updateStudent(@Param('id') id: number, @Body() data: any) {
    return this.service.update(id, data);
  }
}

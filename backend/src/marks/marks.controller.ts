import { Controller, Get, Post, Body, Delete, Param, Put, UseGuards } from '@nestjs/common';
import { MarksService } from './marks.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('marks')
@UseGuards(JwtAuthGuard)
export class MarksController {
  constructor(private service: MarksService) { }

  @Post()
  addMarks(@Body() data: any) {
    return this.service.create(data);
  }

  @Get()
  getAll() {
    return this.service.findAll();
  }

  @Delete(':id')
  deleteMarks(@Param('id') id: number) {
    return this.service.remove(id);
  }

  @Put(':id')
  updateMarks(@Param('id') id: number, @Body() data: any) {
    return this.service.update(id, data);
  }
}

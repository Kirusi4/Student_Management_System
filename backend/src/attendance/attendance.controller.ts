import { Controller, Post, Get, Body, Delete, Param, Put, UseGuards } from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('attendance')
@UseGuards(JwtAuthGuard)
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) { }
  @Post()
  addAttendance(@Body() body) {
    return this.attendanceService.create(body);
  }


  @Get()
  getAll() {
    return this.attendanceService.findAll();
  }

  @Delete(':id')
  deleteAttendance(@Param('id') id: number) {
    return this.attendanceService.remove(id);
  }

  @Put(':id')
  updateAttendance(@Param('id') id: number, @Body() data: any) {
    return this.attendanceService.update(id, data);
  }
}

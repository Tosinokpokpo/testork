import { Controller, Get, Post, Param, Body, Query } from '@nestjs/common';
import { AttendanceService } from './attendance.service';

@Controller('api/attendance')
export class AttendanceController {
  constructor(private attendanceService: AttendanceService) {}

  @Post('record')
  async recordAttendance(@Body() data: any) {
    return this.attendanceService.recordAttendance(data);
  }

  @Get('class/:classId')
  async getClassAttendance(@Param('classId') classId: string, @Query('date') date: string) {
    return this.attendanceService.getClassAttendance(classId, date);
  }

  @Get('student/:studentId')
  async getStudentAttendance(@Param('studentId') studentId: string) {
    return this.attendanceService.getStudentAttendance(studentId);
  }
}

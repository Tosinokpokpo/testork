import { Controller, Get, Post, Param, Body, Query } from '@nestjs/common';
import { GradesService } from './grades.service';

@Controller('api/grades')
export class GradesController {
  constructor(private gradesService: GradesService) {}

  @Post('record')
  async recordGrade(@Body() data: any) {
    return this.gradesService.recordGrade(data);
  }

  @Get('student/:studentId')
  async getStudentGrades(
    @Param('studentId') studentId: string,
    @Query('term') term: string,
    @Query('year') year: string,
  ) {
    return this.gradesService.getStudentGrades(studentId, parseInt(term), parseInt(year));
  }
}

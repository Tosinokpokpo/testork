import { Controller, Get, Param } from '@nestjs/common';
import { StudentsService } from './students.service';

@Controller('api/students')
export class StudentsController {
  constructor(private studentsService: StudentsService) {}

  @Get()
  async findAll() {
    return this.studentsService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string) {
    return this.studentsService.findById(id);
  }

  @Get(':id/timetable')
  async getTimetable(@Param('id') id: string) {
    return this.studentsService.getStudentTimetable(id);
  }

  @Get(':id/assignments')
  async getAssignments(@Param('id') id: string) {
    return this.studentsService.getStudentAssignments(id);
  }
}

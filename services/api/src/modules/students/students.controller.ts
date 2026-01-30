import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { StudentsService } from './students.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@Controller('api/students')
@UseGuards(JwtAuthGuard)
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

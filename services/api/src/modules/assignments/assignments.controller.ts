import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { AssignmentsService } from './assignments.service';

@Controller('api/assignments')
export class AssignmentsController {
  constructor(private assignmentsService: AssignmentsService) {}

  @Get()
  async findAll() {
    return this.assignmentsService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string) {
    return this.assignmentsService.findById(id);
  }

  @Post()
  async create(@Body() data: any) {
    return this.assignmentsService.createAssignment(data);
  }

  @Post(':id/submit')
  async submitAssignment(@Param('id') id: string, @Body() body: any) {
    return this.assignmentsService.submitAssignment(id, body.studentId, body.fileUrl);
  }

  @Post('submission/:submissionId/grade')
  async gradeSubmission(@Param('submissionId') id: string, @Body() body: any) {
    return this.assignmentsService.gradeSubmission(id, body.grade, body.feedback);
  }
}

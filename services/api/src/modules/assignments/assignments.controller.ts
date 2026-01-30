import { Controller, Get, Post, Param, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AssignmentsService } from './assignments.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import {
  CreateAssignmentDto,
  SubmitAssignmentDto,
  GradeSubmissionDto,
} from './dtos/create-assignment.dto';

@ApiTags('Assignments')
@ApiBearerAuth()
@Controller('api/assignments')
@UseGuards(JwtAuthGuard)
export class AssignmentsController {
  constructor(private assignmentsService: AssignmentsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all assignments' })
  async findAll() {
    return this.assignmentsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get assignment by ID' })
  async findById(@Param('id') id: string) {
    return this.assignmentsService.findById(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create new assignment' })
  async create(@Body() data: CreateAssignmentDto) {
    return this.assignmentsService.createAssignment(data);
  }

  @Post(':id/submit')
  @ApiOperation({ summary: 'Submit assignment' })
  async submitAssignment(@Param('id') id: string, @Body() body: SubmitAssignmentDto) {
    return this.assignmentsService.submitAssignment(id, body.studentId, body.fileUrl);
  }

  @Post('submission/:submissionId/grade')
  @ApiOperation({ summary: 'Grade assignment submission' })
  async gradeSubmission(@Param('submissionId') id: string, @Body() body: GradeSubmissionDto) {
    return this.assignmentsService.gradeSubmission(id, body.grade, body.feedback);
  }
}

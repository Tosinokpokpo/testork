import { Controller, Get, Post, Param, Body, UseGuards } from '@nestjs/common';
import { ExamsService } from './exams.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@Controller('api/exams')
@UseGuards(JwtAuthGuard)
export class ExamsController {
  constructor(private examsService: ExamsService) {}

  @Get()
  async findAll() {
    return this.examsService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string) {
    return this.examsService.findById(id);
  }

  @Post()
  async createExam(@Body() data: any) {
    return this.examsService.createExam(data);
  }

  @Post(':id/publish')
  async publishExam(@Param('id') id: string) {
    return this.examsService.publishExam(id);
  }

  @Post(':id/questions')
  async addQuestion(@Param('id') id: string, @Body() data: any) {
    return this.examsService.addQuestion(id, data);
  }

  @Post(':id/start-session')
  async startSession(@Param('id') id: string, @Body() body: any) {
    return this.examsService.startExamSession(id, body.studentId);
  }

  @Post(':sessionId/submit')
  async submitExam(@Param('sessionId') sessionId: string, @Body() body: any) {
    return this.examsService.submitExam(sessionId, body.answers);
  }
}

import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { LiveClassesService } from './live-classes.service';

@Controller('api/live-classes')
export class LiveClassesController {
  constructor(private liveClassesService: LiveClassesService) {}

  @Post()
  async createSession(@Body() data: any) {
    return this.liveClassesService.createLiveSession(data);
  }

  @Post(':id/start')
  async startSession(@Param('id') id: string) {
    return this.liveClassesService.startLiveSession(id);
  }

  @Post(':id/end')
  async endSession(@Param('id') id: string, @Body() body: any) {
    return this.liveClassesService.endLiveSession(id, body.recordingLink);
  }

  @Get('class/:classId/upcoming')
  async getUpcomingSessions(@Param('classId') classId: string) {
    return this.liveClassesService.getUpcomingSessions(classId);
  }
}

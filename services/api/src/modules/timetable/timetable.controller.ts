import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { TimetableService } from './timetable.service';

@Controller('api/timetable')
export class TimetableController {
  constructor(private timetableService: TimetableService) {}

  @Get('class/:classId')
  async getClassTimetable(@Param('classId') classId: string) {
    return this.timetableService.getClassTimetable(classId);
  }

  @Post('slots')
  async createSlot(@Body() data: any) {
    return this.timetableService.createSlot(data);
  }

  @Post('generate')
  async generateTimetable(@Body() body: any) {
    return this.timetableService.generateTimetable(body.classId, body.constraints);
  }
}

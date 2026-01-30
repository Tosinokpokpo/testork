import { Controller, Get, Post, Param, Body, Query } from '@nestjs/common';
import { ReportCardsService } from './report-cards.service';

@Controller('api/report-cards')
export class ReportCardsController {
  constructor(private reportCardsService: ReportCardsService) {}

  @Get('student/:studentId')
  async getReportCard(
    @Param('studentId') studentId: string,
    @Query('term') term: string,
    @Query('year') year: string,
  ) {
    return this.reportCardsService.getStudentReportCard(
      studentId,
      parseInt(term),
      parseInt(year),
    );
  }

  @Post('generate')
  async generateReportCard(@Body() body: any) {
    return this.reportCardsService.generateReportCard(
      body.studentId,
      body.term,
      body.year,
    );
  }

  @Post(':id/publish')
  async publishReportCard(@Param('id') id: string) {
    return this.reportCardsService.publishReportCard(id);
  }
}

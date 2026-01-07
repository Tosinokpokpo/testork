import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class ReportCardsService {
  constructor(private prisma: PrismaService) {}

  async getStudentReportCard(studentId: string, term: number, year: number) {
    return this.prisma.reportCard.findUnique({
      where: { studentId_term_year: { studentId, term, year } },
      include: { student: { include: { user: true } } },
    });
  }

  async generateReportCard(studentId: string, term: number, year: number) {
    // Fetch grades for the term/year
    const grades = await this.prisma.grade.findMany({
      where: { studentId, term, year },
      include: { subject: true },
    });

    const totalMarks = grades.reduce((sum, g) => sum + (g.totalMark || 0), 0);
    const average = grades.length > 0 ? totalMarks / grades.length : 0;

    return this.prisma.reportCard.create({
      data: {
        student: { connect: { id: studentId } },
        term,
        year,
        subjects: grades,
        totalMarks,
        average,
      },
    });
  }

  async publishReportCard(reportCardId: string) {
    return this.prisma.reportCard.update({
      where: { id: reportCardId },
      data: { isPublished: true, publishedAt: new Date() },
    });
  }
}

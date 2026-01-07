import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class GradesService {
  constructor(private prisma: PrismaService) {}

  async recordGrade(data: any) {
    const totalMark = ((data.continuousAssessment || 0) * 0.4) + ((data.examMark || 0) * 0.6);
    const gradePoint = this.calculateGradePoint(totalMark);

    return this.prisma.grade.upsert({
      where: { studentId_subjectId_term_year: { studentId: data.studentId, subjectId: data.subjectId, term: data.term, year: data.year } },
      update: { continuousAssessment: data.continuousAssessment, examMark: data.examMark, totalMark, gradePoint },
      create: {
        student: { connect: { id: data.studentId } },
        subject: { connect: { id: data.subjectId } },
        teacher: { connect: { id: data.teacherId } },
        term: data.term,
        year: data.year,
        continuousAssessment: data.continuousAssessment,
        examMark: data.examMark,
        totalMark,
        gradePoint,
      },
    });
  }

  async getStudentGrades(studentId: string, term: number, year: number) {
    return this.prisma.grade.findMany({
      where: { studentId, term, year },
      include: { subject: true },
    });
  }

  private calculateGradePoint(marks: number): string {
    if (marks >= 80) return 'A';
    if (marks >= 70) return 'B';
    if (marks >= 60) return 'C';
    if (marks >= 50) return 'D';
    if (marks >= 40) return 'E';
    return 'F';
  }
}

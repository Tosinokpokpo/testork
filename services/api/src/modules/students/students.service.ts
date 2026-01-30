import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class StudentsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.student.findMany({
      include: { user: true, class: true, parents: true },
    });
  }

  async findById(id: string) {
    return this.prisma.student.findUnique({
      where: { id },
      include: { user: true, class: true, parents: true },
    });
  }

  async getStudentTimetable(studentId: string) {
    const student = await this.prisma.student.findUnique({
      where: { id: studentId },
    });

    if (!student) {
      return [];
    }

    return this.prisma.timetableSlot.findMany({
      where: { classId: student.classId },
      include: { subject: true, teacher: { include: { user: true } } },
    });
  }

  async getStudentAssignments(studentId: string) {
    const student = await this.prisma.student.findUnique({
      where: { id: studentId },
    });

    if (!student) {
      return [];
    }

    return this.prisma.assignment.findMany({
      where: { classId: student.classId },
      include: { submissions: { where: { studentId } }, subject: true },
    });
  }
}

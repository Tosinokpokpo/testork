import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class AttendanceService {
  constructor(private prisma: PrismaService) {}

  async recordAttendance(data: any) {
    return this.prisma.attendance.upsert({
      where: { studentId_classId_date: { studentId: data.studentId, classId: data.classId, date: new Date(data.date) } },
      update: { status: data.status, remarks: data.remarks },
      create: {
        student: { connect: { id: data.studentId } },
        class: { connect: { id: data.classId } },
        date: new Date(data.date),
        status: data.status,
        remarks: data.remarks,
      },
    });
  }

  async getClassAttendance(classId: string, date: string) {
    return this.prisma.attendance.findMany({
      where: { classId, date: new Date(date) },
      include: { student: { include: { user: true } } },
    });
  }

  async getStudentAttendance(studentId: string) {
    return this.prisma.attendance.findMany({
      where: { studentId },
      include: { class: true },
    });
  }
}

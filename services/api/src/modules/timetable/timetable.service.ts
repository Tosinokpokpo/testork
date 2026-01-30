import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class TimetableService {
  constructor(private prisma: PrismaService) {}

  async getClassTimetable(classId: string) {
    return this.prisma.timetableSlot.findMany({
      where: { classId },
      include: { subject: true, teacher: { include: { user: true } } },
      orderBy: [{ dayOfWeek: 'asc' }, { startTime: 'asc' }],
    });
  }

  async createSlot(data: any) {
    return this.prisma.timetableSlot.create({
      data: {
        class: { connect: { id: data.classId } },
        subject: { connect: { id: data.subjectId } },
        teacher: { connect: { id: data.teacherId } },
        dayOfWeek: data.dayOfWeek,
        startTime: data.startTime, // HH:MM format string
        endTime: data.endTime, // HH:MM format string
        room: data.room,
      },
    });
  }

  async generateTimetable(classId: string, constraints: any) {
    // Placeholder for complex timetable generation algorithm
    // In production, this would use constraint satisfaction or optimization
    return { message: 'Timetable generation in progress', classId };
  }
}

import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class LiveClassesService {
  constructor(private prisma: PrismaService) {}

  async createLiveSession(data: any) {
    return this.prisma.liveSession.create({
      data: {
        title: data.title,
        description: data.description,
        teacher: { connect: { id: data.teacherId } },
        class: { connect: { id: data.classId } },
        startDateTime: new Date(data.startDateTime),
        endDateTime: data.endDateTime ? new Date(data.endDateTime) : null,
        meetingLink: data.meetingLink,
        status: 'SCHEDULED',
      },
    });
  }

  async startLiveSession(sessionId: string) {
    return this.prisma.liveSession.update({
      where: { id: sessionId },
      data: { status: 'ACTIVE' },
    });
  }

  async endLiveSession(sessionId: string, recordingLink?: string) {
    return this.prisma.liveSession.update({
      where: { id: sessionId },
      data: { status: 'COMPLETED', endDateTime: new Date(), recordingUrl: recordingLink },
    });
  }

  async getUpcomingSessions(classId: string) {
    return this.prisma.liveSession.findMany({
      where: { classId, status: { in: ['SCHEDULED', 'ACTIVE'] } },
      include: { teacher: { include: { user: true } } },
      orderBy: { startDateTime: 'asc' },
    });
  }
}

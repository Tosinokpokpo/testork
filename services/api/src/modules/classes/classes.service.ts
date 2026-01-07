import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class ClassesService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.class.findMany({
      include: { classTutor: { include: { user: true } }, students: true, subjects: true },
    });
  }

  async findById(id: string) {
    return this.prisma.class.findUnique({
      where: { id },
      include: { classTutor: { include: { user: true } }, students: true, subjects: true },
    });
  }

  async getClassStudents(classId: string) {
    return this.prisma.student.findMany({
      where: { classId },
      include: { user: true },
    });
  }
}

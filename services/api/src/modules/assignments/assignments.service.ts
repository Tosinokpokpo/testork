import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class AssignmentsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.assignment.findMany({
      include: { class: true, subject: true, teacher: { include: { user: true } }, submissions: true },
    });
  }

  async findById(id: string) {
    return this.prisma.assignment.findUnique({
      where: { id },
      include: { class: true, subject: true, teacher: { include: { user: true } }, submissions: true },
    });
  }

  async createAssignment(data: any) {
    return this.prisma.assignment.create({
      data: {
        title: data.title,
        description: data.description,
        instructions: data.instructions,
        class: { connect: { id: data.classId } },
        subject: { connect: { id: data.subjectId } },
        teacher: { connect: { id: data.teacherId } },
        attachments: data.attachments || [],
        dueDate: new Date(data.dueDate),
      },
    });
  }

  async submitAssignment(assignmentId: string, studentId: string, fileUrl: string) {
    return this.prisma.assignmentSubmission.create({
      data: {
        assignment: { connect: { id: assignmentId } },
        student: { connect: { id: studentId } },
        fileUrl,
      },
    });
  }

  async gradeSubmission(submissionId: string, grade?: number, feedback?: string) {
    return this.prisma.assignmentSubmission.update({
      where: { id: submissionId },
      data: { grade: grade || 0, feedback: feedback || '', status: 'SUBMITTED' },
    });
  }
}

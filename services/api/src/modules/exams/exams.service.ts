import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class ExamsService {
  constructor(private prisma: PrismaService) {}

  async createExam(data: any) {
    return this.prisma.exam.create({
      data: {
        title: data.title,
        description: data.description,
        type: data.type,
        duration: data.duration,
        totalMarks: data.totalMarks,
        class: { connect: { id: data.classId } },
        subject: { connect: { id: data.subjectId } },
        teacher: { connect: { id: data.teacherId } },
        startDateTime: data.startDateTime,
        endDateTime: data.endDateTime,
      },
    });
  }

  async findAll() {
    return this.prisma.exam.findMany({
      include: { class: true, subject: true, teacher: { include: { user: true } }, questions: true },
    });
  }

  async findById(id: string) {
    return this.prisma.exam.findUnique({
      where: { id },
      include: { class: true, subject: true, teacher: { include: { user: true } }, questions: true },
    });
  }

  async publishExam(id: string) {
    return this.prisma.exam.update({
      where: { id },
      data: { isPublished: true },
    });
  }

  async addQuestion(examId: string, questionData: any) {
    return this.prisma.question.create({
      data: {
        exam: { connect: { id: examId } },
        type: questionData.type,
        questionText: questionData.questionText,
        marks: questionData.marks,
        options: questionData.options,
        answerKey: questionData.answerKey,
      },
    });
  }

  async startExamSession(examId: string, studentId: string) {
    return this.prisma.examSession.create({
      data: {
        exam: { connect: { id: examId } },
        student: { connect: { id: studentId } },
        startedAt: new Date(),
        status: 'in-progress',
      },
    });
  }

  async submitExam(sessionId: string, answers: any) {
    return this.prisma.examSession.update({
      where: { id: sessionId },
      data: {
        finishedAt: new Date(),
        answers,
        status: 'submitted',
      },
    });
  }
}

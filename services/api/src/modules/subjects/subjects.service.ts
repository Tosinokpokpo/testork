import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class SubjectsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.subject.findMany({
      include: { teachers: { include: { user: true } }, classes: true },
    });
  }

  async findById(id: string) {
    return this.prisma.subject.findUnique({
      where: { id },
      include: { teachers: { include: { user: true } }, classes: true },
    });
  }

  async create(data: any) {
    return this.prisma.subject.create({
      data: {
        name: data.name,
        code: data.code,
        description: data.description,
        creditHours: data.creditHours,
      },
    });
  }
}

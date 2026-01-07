import { Controller, Get, Param } from '@nestjs/common';
import { ClassesService } from './classes.service';

@Controller('api/classes')
export class ClassesController {
  constructor(private classesService: ClassesService) {}

  @Get()
  async findAll() {
    return this.classesService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string) {
    return this.classesService.findById(id);
  }

  @Get(':id/students')
  async getStudents(@Param('id') id: string) {
    return this.classesService.getClassStudents(id);
  }
}

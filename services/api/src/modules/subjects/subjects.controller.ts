import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { SubjectsService } from './subjects.service';

@Controller('api/subjects')
export class SubjectsController {
  constructor(private subjectsService: SubjectsService) {}

  @Get()
  async findAll() {
    return this.subjectsService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string) {
    return this.subjectsService.findById(id);
  }

  @Post()
  async create(@Body() data: any) {
    return this.subjectsService.create(data);
  }
}

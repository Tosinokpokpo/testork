import { IsString, IsOptional, IsInt, Min, Max, IsDateString, IsEnum } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { ExamType } from '@prisma/client';

export class CreateExamDto {
  @ApiProperty({ example: 'Mathematics Final Exam' })
  @IsString()
  title!: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ enum: ExamType })
  @IsEnum(ExamType)
  type!: ExamType;

  @ApiProperty({ example: 120, description: 'Duration in minutes' })
  @IsInt()
  @Min(10)
  @Max(480)
  @Type(() => Number)
  duration!: number;

  @ApiPropertyOptional({ example: 100 })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Type(() => Number)
  totalMarks?: number;

  @ApiProperty()
  @IsString()
  classId!: string;

  @ApiProperty()
  @IsString()
  subjectId!: string;

  @ApiProperty()
  @IsString()
  teacherId!: string;

  @ApiProperty({ example: '2025-02-20T10:00:00Z' })
  @IsDateString()
  startDateTime!: string;

  @ApiProperty({ example: '2025-02-20T12:00:00Z' })
  @IsDateString()
  endDateTime!: string;
}

export class PublishExamDto {
  @ApiProperty()
  @IsString()
  examId!: string;
}

export class StartExamSessionDto {
  @ApiProperty()
  @IsString()
  studentId!: string;
}

export class SubmitExamDto {
  @ApiProperty({ example: { 'question1': 'optionA', 'question2': 'optionB' } })
  answers!: Record<string, string>;
}

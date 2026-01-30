import { IsString, IsOptional, IsDateString, IsInt, Min, Max } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreateAssignmentDto {
  @ApiProperty({ example: 'Math Homework Chapter 5' })
  @IsString()
  title!: string;

  @ApiPropertyOptional({ example: 'Solve problems 1-20' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  instructions?: string;

  @ApiProperty()
  @IsString()
  classId!: string;

  @ApiProperty()
  @IsString()
  subjectId!: string;

  @ApiProperty({ example: '2025-02-15T23:59:59Z' })
  @IsDateString()
  dueDate!: string;

  @ApiPropertyOptional()
  @IsOptional()
  attachments?: string[];
}

export class SubmitAssignmentDto {
  @ApiProperty()
  @IsString()
  studentId!: string;

  @ApiProperty({ example: 'https://s3.amazonaws.com/file.pdf' })
  @IsString()
  fileUrl!: string;
}

export class GradeSubmissionDto {
  @ApiProperty({ example: 95 })
  @IsInt()
  @Min(0)
  @Max(100)
  @Type(() => Number)
  grade!: number;

  @ApiPropertyOptional({ example: 'Excellent work!' })
  @IsOptional()
  @IsString()
  feedback?: string;
}

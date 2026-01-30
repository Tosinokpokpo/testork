import { IsString, IsInt, IsOptional, IsDateString, IsEnum, Min, Max } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { AttendanceStatus } from '@prisma/client';

export class RecordAttendanceDto {
  @ApiProperty()
  @IsString()
  studentId!: string;

  @ApiProperty()
  @IsString()
  classId!: string;

  @ApiProperty({ example: '2025-01-21' })
  @IsDateString()
  date!: string;

  @ApiProperty({ enum: AttendanceStatus })
  @IsEnum(AttendanceStatus)
  status!: AttendanceStatus;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  remarks?: string;
}

export class RecordGradeDto {
  @ApiProperty()
  @IsString()
  studentId!: string;

  @ApiProperty()
  @IsString()
  subjectId!: string;

  @ApiProperty()
  @IsString()
  teacherId!: string;

  @ApiProperty({ example: 1, description: 'Term (1, 2, or 3)' })
  @IsInt()
  @Min(1)
  @Max(3)
  @Type(() => Number)
  term!: number;

  @ApiProperty({ example: 2025 })
  @IsInt()
  @Min(2000)
  @Type(() => Number)
  year!: number;

  @ApiPropertyOptional({ example: 8.5 })
  @IsOptional()
  @Type(() => Number)
  continuousAssessment?: number;

  @ApiPropertyOptional({ example: 78 })
  @IsOptional()
  @Type(() => Number)
  examMark?: number;
}

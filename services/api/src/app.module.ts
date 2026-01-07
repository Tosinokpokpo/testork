import { Module } from '@nestjs/common';
import { ConfigModule } from './config/config.module';
import { PrismaModule } from './common/prisma/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { StudentsModule } from './modules/students/students.module';
import { ClassesModule } from './modules/classes/classes.module';
import { SubjectsModule } from './modules/subjects/subjects.module';
import { AssignmentsModule } from './modules/assignments/assignments.module';
import { ExamsModule } from './modules/exams/exams.module';
import { TimetableModule } from './modules/timetable/timetable.module';
import { ReportCardsModule } from './modules/report-cards/report-cards.module';
import { AttendanceModule } from './modules/attendance/attendance.module';
import { LiveClassesModule } from './modules/live-classes/live-classes.module';
import { GradesModule } from './modules/grades/grades.module';

@Module({
  imports: [
    ConfigModule,
    PrismaModule,
    AuthModule,
    UsersModule,
    StudentsModule,
    ClassesModule,
    SubjectsModule,
    AssignmentsModule,
    ExamsModule,
    TimetableModule,
    ReportCardsModule,
    AttendanceModule,
    LiveClassesModule,
    GradesModule,
  ],
})
export class AppModule {}

import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  // Create roles
  const adminRole = await prisma.role.upsert({
    where: { name: 'ADMIN' },
    update: {},
    create: {
      name: 'ADMIN',
      description: 'Administrator role',
      permissions: {
        users: ['create', 'read', 'update', 'delete'],
        classes: ['create', 'read', 'update', 'delete'],
        reports: ['read'],
      },
    },
  });

  const teacherRole = await prisma.role.upsert({
    where: { name: 'TEACHER' },
    update: {},
    create: {
      name: 'TEACHER',
      description: 'Teacher role',
      permissions: {
        assignments: ['create', 'read', 'update'],
        exams: ['create', 'read', 'update'],
        grades: ['create', 'read', 'update'],
        attendance: ['create', 'read'],
      },
    },
  });

  const studentRole = await prisma.role.upsert({
    where: { name: 'STUDENT' },
    update: {},
    create: {
      name: 'STUDENT',
      description: 'Student role',
      permissions: {
        assignments: ['read'],
        exams: ['read', 'update'],
        grades: ['read'],
      },
    },
  });

  const parentRole = await prisma.role.upsert({
    where: { name: 'PARENT' },
    update: {},
    create: {
      name: 'PARENT',
      description: 'Parent role',
      permissions: {
        children: ['read'],
        grades: ['read'],
        attendance: ['read'],
      },
    },
  });

  const staffRole = await prisma.role.upsert({
    where: { name: 'STAFF' },
    update: {},
    create: {
      name: 'STAFF',
      description: 'Staff role',
      permissions: {
        attendance: ['read', 'create'],
      },
    },
  });

  console.log('Roles created:', { adminRole, teacherRole, studentRole, parentRole, staffRole });

  // Create demo users
  const hashedPassword = await bcrypt.hash('password', 10);

  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@genial.edu' },
    update: {},
    create: {
      email: 'admin@genial.edu',
      firstName: 'Admin',
      lastName: 'User',
      password: hashedPassword,
      isActive: true,
      roleId: adminRole.id,
    },
  });

  const teacherUser = await prisma.user.upsert({
    where: { email: 'teacher@genial.edu' },
    update: {},
    create: {
      email: 'teacher@genial.edu',
      firstName: 'John',
      lastName: 'Doe',
      password: hashedPassword,
      isActive: true,
      roleId: teacherRole.id,
    },
  });

  const studentUser = await prisma.user.upsert({
    where: { email: 'student@genial.edu' },
    update: {},
    create: {
      email: 'student@genial.edu',
      firstName: 'Jane',
      lastName: 'Smith',
      password: hashedPassword,
      isActive: true,
      roleId: studentRole.id,
    },
  });

  const parentUser = await prisma.user.upsert({
    where: { email: 'parent@genial.edu' },
    update: {},
    create: {
      email: 'parent@genial.edu',
      firstName: 'Mr.',
      lastName: 'Smith',
      password: hashedPassword,
      isActive: true,
      roleId: parentRole.id,
    },
  });

  console.log('Demo users created:', { adminUser, teacherUser, studentUser, parentUser });

  // Create a class
  const jsClass = await prisma.class.create({
    data: {
      name: 'JSS 2A',
      year: 2,
      section: 'A',
      capacity: 40,
    },
  });

  // Create teacher profile
  const teacherProfile = await prisma.teacher.create({
    data: {
      userId: teacherUser.id,
      staffNo: 'TCH001',
      qualification: 'B.Sc Education, M.Ed',
    },
  });

  // Create student profile
  const studentProfile = await prisma.student.create({
    data: {
      userId: studentUser.id,
      admissionNo: 'STD001',
      classId: jsClass.id,
      dateOfBirth: new Date('2007-05-15'),
      gender: 'Female',
      bloodGroup: 'O+',
    },
  });

  // Create parent profile
  const parentProfile = await prisma.parent.create({
    data: {
      userId: parentUser.id,
      occupation: 'Engineer',
      address: '123 Main Street',
    },
  });

  // Link student to parent
  await prisma.student.update({
    where: { id: studentProfile.id },
    data: {
      parents: {
        connect: [{ id: parentProfile.id }],
      },
    },
  });

  // Create subjects
  const mathSubject = await prisma.subject.create({
    data: {
      name: 'Mathematics',
      code: 'MATH101',
      creditHours: 3,
    },
  });

  const englishSubject = await prisma.subject.create({
    data: {
      name: 'English Language',
      code: 'ENG101',
      creditHours: 3,
    },
  });

  // Assign teacher to subjects
  await prisma.subject.update({
    where: { id: mathSubject.id },
    data: {
      teachers: { connect: [{ id: teacherProfile.id }] },
      classes: { connect: [{ id: jsClass.id }] },
    },
  });

  console.log('Seeding completed!');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });

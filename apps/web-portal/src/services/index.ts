import api from './api';

export const authService = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),

  register: (data: any) =>
    api.post('/auth/register', data),
};

export const studentService = {
  getProfile: (id: string) =>
    api.get(`/students/${id}`),

  getTimetable: (id: string) =>
    api.get(`/students/${id}/timetable`),

  getAssignments: (id: string) =>
    api.get(`/students/${id}/assignments`),

  submitAssignment: (assignmentId: string, studentId: string, fileUrl: string) =>
    api.post(`/assignments/${assignmentId}/submit`, { studentId, fileUrl }),
};

export const examService = {
  getExams: () =>
    api.get('/exams'),

  createExam: (data: any) =>
    api.post('/exams', data),

  startExam: (examId: string, studentId: string) =>
    api.post(`/exams/${examId}/start-session`, { studentId }),

  submitExam: (sessionId: string, answers: any) =>
    api.post(`/exams/${sessionId}/submit`, { answers }),
};

export const reportCardService = {
  getReportCard: (studentId: string, term: number, year: number) =>
    api.get(`/report-cards/student/${studentId}`, { params: { term, year } }),

  generateReportCard: (studentId: string, term: number, year: number) =>
    api.post('/report-cards/generate', { studentId, term, year }),
};

export const timetableService = {
  getClassTimetable: (classId: string) =>
    api.get(`/timetable/class/${classId}`),

  generateTimetable: (classId: string, constraints: any) =>
    api.post('/timetable/generate', { classId, constraints }),
};

export const attendanceService = {
  recordAttendance: (data: any) =>
    api.post('/attendance/record', data),

  getStudentAttendance: (studentId: string) =>
    api.get(`/attendance/student/${studentId}`),
};

export const liveClassService = {
  createSession: (data: any) =>
    api.post('/live-classes', data),

  getUpcomingSessions: (classId: string) =>
    api.get(`/live-classes/class/${classId}/upcoming`),

  startSession: (sessionId: string) =>
    api.post(`/live-classes/${sessionId}/start`),
};

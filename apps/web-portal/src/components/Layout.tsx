import React, { ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

interface LayoutProps {
  children: ReactNode;
  role: 'admin' | 'teacher' | 'student' | 'parent';
}

export default function Layout({ children, role }: LayoutProps) {
  const router = useRouter();

  const menuItems: Record<string, Array<{ label: string; href: string }>> = {
    admin: [
      { label: 'Dashboard', href: '/admin/dashboard' },
      { label: 'Users', href: '/admin/users' },
      { label: 'Classes', href: '/admin/classes' },
      { label: 'Timetable', href: '/admin/timetable' },
      { label: 'Reports', href: '/admin/reports' },
    ],
    teacher: [
      { label: 'Dashboard', href: '/teacher/dashboard' },
      { label: 'My Classes', href: '/teacher/classes' },
      { label: 'Create Exam', href: '/teacher/exams/create' },
      { label: 'Assignments', href: '/teacher/assignments' },
      { label: 'Grades', href: '/teacher/grades' },
      { label: 'Live Classes', href: '/teacher/live' },
    ],
    student: [
      { label: 'Dashboard', href: '/student/dashboard' },
      { label: 'Timetable', href: '/student/timetable' },
      { label: 'Assignments', href: '/student/assignments' },
      { label: 'Exams', href: '/student/exams' },
      { label: 'Report Card', href: '/student/report-card' },
      { label: 'Live Classes', href: '/student/live' },
    ],
    parent: [
      { label: 'Dashboard', href: '/parent/dashboard' },
      { label: 'Report Cards', href: '/parent/report-cards' },
      { label: 'Attendance', href: '/parent/attendance' },
      { label: 'Messages', href: '/parent/messages' },
    ],
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('userId');
    router.push('/login');
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-gray-800 text-white p-6 overflow-y-auto">
        <h2 className="text-2xl font-bold mb-8">Genial College</h2>
        <nav className="space-y-2">
          {menuItems[role]?.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block px-4 py-2 rounded transition ${
                router.pathname === item.href ? 'bg-blue-600' : 'hover:bg-gray-700'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-gray-700">
          <button
            onClick={handleLogout}
            className="w-full px-4 py-2 bg-red-600 rounded hover:bg-red-700 transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {children}
        </div>
      </div>
    </div>
  );
}

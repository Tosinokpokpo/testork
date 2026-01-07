import React from 'react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-700">
      {/* Navigation */}
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">Genial College</h1>
          <div className="space-x-4">
            <Link href="/login" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
              Login
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 py-20 text-white">
        <h2 className="text-5xl font-bold mb-4">Welcome to Genial College</h2>
        <p className="text-xl mb-8">
          A comprehensive online learning platform for students, teachers, parents, and administrators
        </p>

        {/* Portal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {/* Admin Portal */}
          <Link href="/admin">
            <div className="bg-white text-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl cursor-pointer transition">
              <h3 className="text-xl font-bold mb-2">📊 Admin Portal</h3>
              <p className="text-sm">Manage users, classes, timetables, and reports</p>
            </div>
          </Link>

          {/* Teacher Portal */}
          <Link href="/teacher">
            <div className="bg-white text-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl cursor-pointer transition">
              <h3 className="text-xl font-bold mb-2">👨‍🏫 Teacher Portal</h3>
              <p className="text-sm">Create exams, assignments, and manage grades</p>
            </div>
          </Link>

          {/* Student Portal */}
          <Link href="/student">
            <div className="bg-white text-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl cursor-pointer transition">
              <h3 className="text-xl font-bold mb-2">👨‍🎓 Student Portal</h3>
              <p className="text-sm">View timetable, assignments, and take exams</p>
            </div>
          </Link>

          {/* Parent Portal */}
          <Link href="/parent">
            <div className="bg-white text-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl cursor-pointer transition">
              <h3 className="text-xl font-bold mb-2">👨‍👩‍👧 Parent Portal</h3>
              <p className="text-sm">Monitor child progress and view reports</p>
            </div>
          </Link>
        </div>

        {/* Features Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <h4 className="text-2xl font-bold mb-2">📚 Assignments & Exams</h4>
            <p>Complete assignments, take CBT exams, and quizzes with instant feedback</p>
          </div>
          <div className="text-center">
            <h4 className="text-2xl font-bold mb-2">📅 Timetable</h4>
            <p>Smart timetable maker and real-time schedule updates</p>
          </div>
          <div className="text-center">
            <h4 className="text-2xl font-bold mb-2">🎓 Report Cards</h4>
            <p>Automated report card generation and performance tracking</p>
          </div>
        </div>
      </div>
    </div>
  );
}

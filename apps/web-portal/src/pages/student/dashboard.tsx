import React, { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import ProtectedRoute from '@/components/ProtectedRoute';
import axios from 'axios';

function StudentDashboardContent() {
  const [studentData, setStudentData] = useState<any>(null);
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        const studentId = localStorage.getItem('userId');
        const headers = { Authorization: `Bearer ${token}` };

        const [student, assignmentRes] = await Promise.all([
          axios.get(`${process.env.NEXT_PUBLIC_API_URL}/students/${studentId}`, { headers }),
          axios.get(`${process.env.NEXT_PUBLIC_API_URL}/students/${studentId}/assignments`, { headers }),
        ]);

        setStudentData(student.data.data);
        setAssignments(assignmentRes.data.data || []);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <Layout role="student">
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Welcome, {studentData?.user?.firstName}!</h1>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-blue-100 text-blue-700 p-6 rounded-lg">
            <p className="text-sm font-semibold">Class</p>
            <p className="text-2xl font-bold mt-2">{studentData?.class?.name}</p>
          </div>
          <div className="bg-green-100 text-green-700 p-6 rounded-lg">
            <p className="text-sm font-semibold">Pending Assignments</p>
            <p className="text-3xl font-bold mt-2">{assignments.length}</p>
          </div>
          <div className="bg-purple-100 text-purple-700 p-6 rounded-lg">
            <p className="text-sm font-semibold">Attendance</p>
            <p className="text-3xl font-bold mt-2">95%</p>
          </div>
          <div className="bg-yellow-100 text-yellow-700 p-6 rounded-lg">
            <p className="text-sm font-semibold">GPA</p>
            <p className="text-3xl font-bold mt-2">3.8</p>
          </div>
        </div>

        {/* My Assignments */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-4">My Assignments</h2>
          <div className="space-y-3">
            {assignments.slice(0, 5).map((assignment: any) => (
              <div key={assignment.id} className="border-b pb-3">
                <p className="font-semibold">{assignment.title}</p>
                <p className="text-sm text-gray-600">Due: {new Date(assignment.dueDate).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button className="bg-blue-600 text-white py-3 rounded font-semibold hover:bg-blue-700">
            View Timetable
          </button>
          <button className="bg-purple-600 text-white py-3 rounded font-semibold hover:bg-purple-700">
            Take Quiz
          </button>
          <button className="bg-green-600 text-white py-3 rounded font-semibold hover:bg-green-700">
            View Report Card
          </button>
          <button className="bg-red-600 text-white py-3 rounded font-semibold hover:bg-red-700">
            Join Live Class
          </button>
        </div>
      </div>
    </Layout>
  );
}

export default function StudentDashboard() {
  return (
    <ProtectedRoute requiredRole="STUDENT">
      <StudentDashboardContent />
    </ProtectedRoute>
  );
}

import React, { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import ProtectedRoute from '@/components/ProtectedRoute';
import axios from 'axios';

function TeacherDashboardContent() {
  const [classes, setClasses] = useState([]);
  const [exams, setExams] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        const headers = { Authorization: `Bearer ${token}` };

        const [classRes, examRes] = await Promise.all([
          axios.get(`${process.env.NEXT_PUBLIC_API_URL}/classes`, { headers }),
          axios.get(`${process.env.NEXT_PUBLIC_API_URL}/exams`, { headers }),
        ]);

        setClasses(classRes.data.data || []);
        setExams(examRes.data.data || []);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <Layout role="teacher">
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Teacher Dashboard</h1>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-100 text-blue-700 p-6 rounded-lg">
            <p className="text-sm font-semibold">My Classes</p>
            <p className="text-3xl font-bold mt-2">{classes.length}</p>
          </div>
          <div className="bg-purple-100 text-purple-700 p-6 rounded-lg">
            <p className="text-sm font-semibold">Created Exams</p>
            <p className="text-3xl font-bold mt-2">{exams.length}</p>
          </div>
          <div className="bg-green-100 text-green-700 p-6 rounded-lg">
            <p className="text-sm font-semibold">Pending Submissions</p>
            <p className="text-3xl font-bold mt-2">5</p>
          </div>
        </div>

        {/* Actions */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button className="bg-blue-600 text-white py-3 rounded font-semibold hover:bg-blue-700">
              Create Assignment
            </button>
            <button className="bg-purple-600 text-white py-3 rounded font-semibold hover:bg-purple-700">
              Create Exam
            </button>
            <button className="bg-green-600 text-white py-3 rounded font-semibold hover:bg-green-700">
              Grade Assignments
            </button>
            <button className="bg-red-600 text-white py-3 rounded font-semibold hover:bg-red-700">
              Start Live Class
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default function TeacherDashboard() {
  return (
    <ProtectedRoute requiredRole="TEACHER">
      <TeacherDashboardContent />
    </ProtectedRoute>
  );
}

import React, { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import ProtectedRoute from '@/components/ProtectedRoute';
import axios from 'axios';

function AdminDashboardContent() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalTeachers: 0,
    totalClasses: 0,
    totalExams: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');
        const headers = { Authorization: `Bearer ${token}` };

        const [students, classes, exams] = await Promise.all([
          axios.get(`${process.env.NEXT_PUBLIC_API_URL}/students`, { headers }),
          axios.get(`${process.env.NEXT_PUBLIC_API_URL}/classes`, { headers }),
          axios.get(`${process.env.NEXT_PUBLIC_API_URL}/exams`, { headers }),
        ]);

        setStats({
          totalStudents: students.data.data?.length || 0,
          totalTeachers: 0,
          totalClasses: classes.data.data?.length || 0,
          totalExams: exams.data.data?.length || 0,
        });
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <Layout role="admin">
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Total Students" value={stats.totalStudents} color="blue" />
          <StatCard label="Total Teachers" value={stats.totalTeachers} color="green" />
          <StatCard label="Total Classes" value={stats.totalClasses} color="purple" />
          <StatCard label="Total Exams" value={stats.totalExams} color="red" />
        </div>

        {/* Admin Actions */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <AdminAction label="Manage Users" />
            <AdminAction label="Create Classes" />
            <AdminAction label="Generate Timetable" />
            <AdminAction label="Manage Subjects" />
            <AdminAction label="View Reports" />
            <AdminAction label="Settings" />
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default function AdminDashboard() {
  return (
    <ProtectedRoute requiredRole="ADMIN">
      <AdminDashboardContent />
    </ProtectedRoute>
  );
}

function StatCard({ label, value, color }: any) {
  const colors: any = {
    blue: 'bg-blue-100 text-blue-700',
    green: 'bg-green-100 text-green-700',
    purple: 'bg-purple-100 text-purple-700',
    red: 'bg-red-100 text-red-700',
  };

  return (
    <div className={`${colors[color]} p-6 rounded-lg`}>
      <p className="text-sm font-semibold">{label}</p>
      <p className="text-3xl font-bold mt-2">{value}</p>
    </div>
  );
}

function AdminAction({ label }: any) {
  return (
    <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 rounded transition">
      {label}
    </button>
  );
}

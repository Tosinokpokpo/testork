import React, { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import ProtectedRoute from '@/components/ProtectedRoute';
import axios from 'axios';

function ParentDashboardContent() {
  const [children, setChildren] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        const headers = { Authorization: `Bearer ${token}` };

        // Fetch parent's children
        // const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/parents/me/children`, { headers });
        // setChildren(res.data.data || []);
      } catch (error) {
        console.error('Failed to fetch children:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <Layout role="parent">
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Parent Dashboard</h1>

        {/* Child Selection */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-4">Your Children</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border-l-4 border-blue-600 pl-4 py-3">
              <p className="font-semibold text-lg">John Doe</p>
              <p className="text-sm text-gray-600">Class: JSS 2A</p>
              <button className="mt-2 text-blue-600 font-semibold hover:underline">View Details</button>
            </div>
            <div className="border-l-4 border-purple-600 pl-4 py-3">
              <p className="font-semibold text-lg">Jane Doe</p>
              <p className="text-sm text-gray-600">Class: JSS 1B</p>
              <button className="mt-2 text-purple-600 font-semibold hover:underline">View Details</button>
            </div>
          </div>
        </div>

        {/* Quick Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-green-100 text-green-700 p-6 rounded-lg">
            <p className="text-sm font-semibold">Average Attendance</p>
            <p className="text-3xl font-bold mt-2">92%</p>
          </div>
          <div className="bg-blue-100 text-blue-700 p-6 rounded-lg">
            <p className="text-sm font-semibold">Pending Results</p>
            <p className="text-3xl font-bold mt-2">2</p>
          </div>
          <div className="bg-purple-100 text-purple-700 p-6 rounded-lg">
            <p className="text-sm font-semibold">Messages from School</p>
            <p className="text-3xl font-bold mt-2">3</p>
          </div>
        </div>

        {/* Actions */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
          <div className="space-y-2">
            <button className="w-full text-left px-4 py-3 hover:bg-gray-100 rounded">
              View Child's Report Card
            </button>
            <button className="w-full text-left px-4 py-3 hover:bg-gray-100 rounded">
              Check Attendance Record
            </button>
            <button className="w-full text-left px-4 py-3 hover:bg-gray-100 rounded">
              View Timetable
            </button>
            <button className="w-full text-left px-4 py-3 hover:bg-gray-100 rounded">
              Message Teacher
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default function ParentDashboard() {
  return (
    <ProtectedRoute requiredRole="PARENT">
      <ParentDashboardContent />
    </ProtectedRoute>
  );
}

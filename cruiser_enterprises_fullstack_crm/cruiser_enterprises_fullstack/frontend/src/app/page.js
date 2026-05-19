
'use client';

import { useState } from 'react';

export default function Home() {
  const [formData, setFormData] = useState({
    clientName: '',
    phone: '',
    email: '',
    company: '',
    requirement: '',
    status: '',
  });

  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpload = async () => {
    const data = new FormData();

    Object.keys(formData).forEach((key) => {
      data.append(key, formData[key]);
    });

    if (file) {
      data.append('file', file);
    }

    try {
      const response = await fetch('http://localhost:5000/api/upload', {
        method: 'POST',
        body: data,
      });

      const result = await response.json();
      setMessage(result.message);
    } catch (error) {
      setMessage('Upload Failed');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl p-10">

        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-5xl font-bold">
              Cruiser Enterprises CRM
            </h1>
            <p className="text-gray-500 mt-2">
              Full Stack Client Management System
            </p>
          </div>

          <button className="bg-black text-white px-6 py-3 rounded-2xl">
            Admin Dashboard
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          <div className="bg-gray-50 p-6 rounded-2xl border">

            <h2 className="text-2xl font-semibold mb-6">
              Client Information
            </h2>

            <input
              type="text"
              name="clientName"
              placeholder="Client Name"
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 mb-4"
            />

            <input
              type="text"
              name="company"
              placeholder="Company Name"
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 mb-4"
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 mb-4"
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 mb-4"
            />

            <textarea
              name="requirement"
              placeholder="Client Requirement"
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 mb-4"
            />

            <select
              name="status"
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3"
            >
              <option>Select Status</option>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

          </div>

          <div className="bg-gray-50 p-6 rounded-2xl border">

            <h2 className="text-2xl font-semibold mb-6">
              Upload Files
            </h2>

            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
              className="w-full border rounded-xl px-4 py-3 mb-6"
            />

            <button
              onClick={handleUpload}
              className="w-full bg-black text-white py-4 rounded-2xl text-lg"
            >
              Upload Client Data
            </button>

            {message && (
              <p className="mt-6 text-center text-green-600 font-bold">
                {message}
              </p>
            )}

            <div className="mt-10">
              <h3 className="text-xl font-semibold mb-4">
                CRM Features
              </h3>

              <ul className="space-y-2 text-gray-700">
                <li>✅ Client Management</li>
                <li>✅ File Upload</li>
                <li>✅ Lead Tracking</li>
                <li>✅ Admin Dashboard</li>
                <li>✅ Status Tracking</li>
                <li>✅ MongoDB Database</li>
              </ul>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';

export default function Home() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');

  const handleUpload = async () => {
    if (!file) {
      setMessage('Please select a file');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('http://localhost:5000/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      setMessage(data.message);
    } catch (error) {
      setMessage('Upload failed');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-4xl mx-auto bg-white shadow-2xl rounded-3xl p-8">
        <h1 className="text-4xl font-bold mb-6">
          Cruiser Enterprises CRM
        </h1>

        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="w-full border rounded-xl px-4 py-3 mb-4"
        />

        <button
          onClick={handleUpload}
          className="w-full bg-black text-white py-3 rounded-2xl"
        >
          Upload File
        </button>

        {message && (
          <p className="mt-4 text-green-600 font-semibold">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

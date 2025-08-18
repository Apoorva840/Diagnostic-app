// src/screens/user/Dashboard.jsx
import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';

export default function Dashboard() {
  const [userName, setUserName] = useState('');

  const links = [
    { label: 'Upload', path: '/user/upload' },
    { label: 'History', path: '/user/history' }
  ];

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser?.name) setUserName(storedUser.name);
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="d-flex">
      <Sidebar links={links} />
      <div className="p-4 flex-grow-1">
        <h3>Welcome, {userName || 'User'}</h3>
        <p>Book your diagnostic tests with ease. Use the sidebar to upload prescriptions or view history.</p>
      </div>
    </div>
  );
}

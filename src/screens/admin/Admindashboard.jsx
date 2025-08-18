import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import API from '../../services/api';
import { useAuth } from '../../context/Authcontext';

export default function AdminDashboard() {
  const { token } = useAuth();
  const [counts, setCounts] = useState({ users: 0, labs: 0, orders: 0 });

  const links = [
    { label: 'Dashboard', path: '/admin/dashboard' },
    { label: 'Users', path: '/admin/users' },
    { label: 'Labs', path: '/admin/labs' },
    
  ];

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const [userRes, labRes, orderRes] = await Promise.all([
          API.get('/users/count', { headers: { Authorization: `Bearer ${token}` } }),
          API.get('/admin/labs/count', { headers: { Authorization: `Bearer ${token}` } }),
          API.get('/orders/count', { headers: { Authorization: `Bearer ${token}` } }),
        ]);

        setCounts({
          users: userRes.data.count,
          labs: labRes.data.count,
          orders: orderRes.data.count,
        });
      } catch (err) {
        console.error('Error fetching counts:', err);
      }
    };

    fetchCounts();
  }, [token]);

  return (
    <div className="d-flex">
      <Sidebar links={links} />
      <div className="p-4 flex-grow-1">
        <h3>Admin Dashboard</h3>
        <p>Users: {counts.users} | Labs: {counts.labs} | Orders: {counts.orders}</p>
      </div>
    </div>
  );
}

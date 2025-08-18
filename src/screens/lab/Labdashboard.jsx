import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import API from '../../services/api';
import { useAuth } from '../../context/Authcontext';

export default function LabDashboard() {
  const { token } = useAuth();
  const [orderCount, setOrderCount] = useState(0);

  const links = [
    { label: 'Lab Dashboard', path: '/labdashboard' },
    { label: 'Orders', path: '/lab/orders' },
    { label: 'Reports', path: '/lab/reports' }
  ];

  useEffect(() => {
    const fetchOrderCount = async () => {
      try {
        const res = await API.get('/labs/lab/orders/count', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setOrderCount(res.data.count);
      } catch (err) {
        console.error('Error fetching lab order count:', err);
      }
    };

    fetchOrderCount();
  }, [token]);

  return (
    <div className="d-flex">
      <Sidebar links={links} />
      <div className="p-4 flex-grow-1">
        <h3>Lab Dashboard</h3>
        <p>New Orders: {orderCount}</p>
        <a href="/lab/orders" className="btn btn-primary">View Orders List</a>
      </div>
    </div>
  );
}

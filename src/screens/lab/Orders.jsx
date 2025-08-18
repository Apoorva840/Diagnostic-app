// src/screens/lab/Orders.jsx
import React, { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import API from "../../services/api";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const links = [
    { label: "Dashboard", path: "/lab/dashboard" },
    { label: "Orders", path: "/lab/orders" },
    { label: "Reports", path: "/lab/reports" },
  ];

  const fetchOrders = async () => {
    try {
      const res = await API.get("/orders/lab");
      setOrders(res.data.data || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, status) => {
    try {
      const res = await API.patch(`/orders/${orderId}/status`, { status });
      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? { ...o, status: res.data.data.status } : o))
      );
    } catch (err) {
      console.error(err);
      alert("Failed to update status");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="d-flex">
      <Sidebar links={links} />
      <div className="p-4 flex-grow-1">
        <h3>Orders Received</h3>

        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p className="text-danger">{error}</p>
        ) : orders.length === 0 ? (
          <p>No orders found</p>
        ) : (
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Test(s)</th>
                <th>Prescription</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>{order.user?.name || "N/A"}</td>
                  <td>
                    {order.items?.length
                      ? order.items.map((item) => item.test?.name || "N/A").join(", ")
                      : "N/A"}
                  </td>
                  <td>
                    {order.prescription?.url ? (
                      <a href={order.prescription.url} target="_blank" rel="noreferrer">
                        View File
                      </a>
                    ) : (
                      "N/A"
                    )}
                  </td>
                  <td>{order.status}</td>
                  <td className="d-flex gap-2">
                    <button
                      className="btn btn-success"
                      onClick={() => handleStatusChange(order._id, "Accepted")}
                    >
                      Accept
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleStatusChange(order._id, "Rejected")}
                    >
                      Reject
                    </button>
                    <button
                      className="btn btn-warning"
                      onClick={() => handleStatusChange(order._id, "Completed")}
                    >
                      Mark Completed
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

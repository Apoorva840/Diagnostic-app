// src/screens/user/Bookinghistory.jsx
import React, { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import axios from "axios";
import { useAuth } from "../../context/Authcontext";

export default function Bookinghistory() {
  const links = [
    { label: "Upload", path: "/user/upload" },
    { label: "History", path: "/user/history" },
  ];

  const { token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/orders/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setOrders(res.data.data || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load booking history");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [token]);

  return (
    <div className="d-flex">
      <Sidebar links={links} />
      <div className="p-4 flex-grow-1">
        <h3>Booking History</h3>

        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p className="text-danger">{error}</p>
        ) : orders.length === 0 ? (
          <p>No bookings found</p>
        ) : (
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Test Name(s)</th>
                <th>Date</th>
                <th>Status</th>
                <th>Prescription</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>
                    {order.items?.map((item) => item.test?.name || "").join(", ")}
                  </td>
                  <td>
                    {order.bookingDate
                      ? new Date(order.bookingDate).toLocaleDateString("en-IN")
                      : "N/A"}
                  </td>
                  <td>{order.status}</td>
                  <td>
                    {order.prescription?.url ? (
                      <a
                        href={order.prescription.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {order.prescription.originalname || "View File"}
                      </a>
                    ) : (
                      "N/A"
                    )}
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

import React, { useEffect, useState } from "react";
import API from "../../services/api";
import { useAuth } from "../../context/Authcontext";

export default function Reports() {
  const { token } = useAuth();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await API.get("/orders/lab/reports", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setReports(res.data.data);
      } catch (err) {
        setError("Failed to load reports");
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, [token]);

  if (loading) return <p className="p-4">Loading reports...</p>;
  if (error) return <p className="p-4 text-red-500">{error}</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Reports (Completed Orders)</h2>
      {reports.length === 0 ? (
        <p className="text-gray-600">No completed reports found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th className="border border-gray-300 px-4 py-2 text-left">Patient</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Tests</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Booking Date</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Report</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((order) => (
                <tr key={order._id} className="hover:bg-gray-50">
                  <td className="border border-gray-300 px-4 py-2">
                    {order.user?.name || "N/A"} <br />
                    <span className="text-sm text-gray-500">{order.user?.email}</span>
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {order.items.map((item) => (
                      <div key={item._id}>
                        {item.test?.name} – ₹{item.price}
                      </div>
                    ))}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {order.bookingDate
                      ? new Date(order.bookingDate).toLocaleDateString()
                      : "Not Scheduled"}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {order.report?.url ? (
                      <a
                        href={order.report.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 underline"
                      >
                        View
                      </a>
                    ) : (
                      "No report uploaded"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// src/screens/user/Uploadtest.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import { useAuth } from "../../context/Authcontext";

export default function Uploadtest() {
  const { token } = useAuth();
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [testInput, setTestInput] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [availableTests, setAvailableTests] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTests = async () => {
      try {
        const res = await API.get("/tests");
        setAvailableTests(res.data);
      } catch (err) {
        console.error("Failed to fetch tests:", err);
      }
    };
    fetchTests();
  }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return setMessage("Please select a file");
    if (!testInput.trim()) return setMessage("Please enter at least one test");

    const tests = testInput
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const invalidTests = tests.filter(
      (t) => !availableTests.some((test) => test.name.toLowerCase() === t.toLowerCase())
    );
    if (invalidTests.length > 0) {
      return setMessage(`Invalid test names: ${invalidTests.join(", ")}`);
    }

    try {
      const formData = new FormData();
      formData.append("file", file);

      const uploadRes = await API.post("/tests/upload", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      await API.post(
        "/orders",
        {
          tests,
          prescriptionFilePath: uploadRes.data.filePath,
          bookingDate,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessage("Order placed successfully!");
      setTimeout(() => navigate("/user/history"), 2500);
    } catch (err) {
      console.error("Upload/order error:", err.response?.data || err);
      setMessage(err.response?.data?.message || "Upload or order placement failed");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Upload Test Prescription</h2>
      {message && <div className="alert alert-info">{message}</div>}

      <form onSubmit={handleUpload}>
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="form-control mb-3"
        />
        <input
          type="text"
          placeholder="Enter test names (comma separated)"
          value={testInput}
          onChange={(e) => setTestInput(e.target.value)}
          className="form-control mb-3"
        />
        <input
          type="date"
          value={bookingDate}
          onChange={(e) => setBookingDate(e.target.value)}
          className="form-control mb-3"
        />
        <button type="submit" className="btn btn-primary">
          Upload & Place Order
        </button>
      </form>
    </div>
  );
}

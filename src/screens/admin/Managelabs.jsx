import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import API from '../../services/api';

export default function Managelabs() {
  const [labs, setLabs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [currentLab, setCurrentLab] = useState(null);
  const [labName, setLabName] = useState('');
  const [labCity, setLabCity] = useState('');

  const links = [
    { label: 'Dashboard', path: '/admin/dashboard' },
    { label: 'Users', path: '/admin/users' },
    { label: 'Labs', path: '/admin/labs' },
  ];

  // Fetch labs
  useEffect(() => {
    const fetchLabs = async () => {
      try {
        const res = await API.get('/admin/labs'); // Backend route
        setLabs(Array.isArray(res.data.data) ? res.data.data : []);
      } catch (err) {
        console.error('Error fetching labs:', err);
        setLabs([]);
        setError('Failed to fetch labs');
      } finally {
        setLoading(false);
      }
    };

    fetchLabs();
  }, []);

  // Remove lab
  const handleRemove = async (id) => {
    if (!window.confirm('Are you sure you want to remove this lab?')) return;

    try {
      await API.delete(`/admin/labs/${id}`);
      setLabs((prev) => prev.filter((lab) => lab._id !== id));
      setSuccess('Lab removed successfully');
    } catch (err) {
      console.error('Error removing lab:', err);
      setError('Failed to remove lab');
    }
  };

  // Open edit modal
  const handleEdit = (lab) => {
    setCurrentLab(lab);
    setLabName(lab.labName || lab.name || '');
    setLabCity(lab.labCity || '');
    setShowModal(true);
  };

  // Save lab update
  const handleSave = async () => {
    try {
      const res = await API.put(`/admin/labs/${currentLab._id}`, {
        labName,
        labCity,
      });

      // Update state
      setLabs((prev) =>
        prev.map((lab) =>
          lab._id === currentLab._id ? res.data.data : lab
        )
      );

      setSuccess('Lab updated successfully');
      setShowModal(false);
    } catch (err) {
      console.error('Error updating lab:', err);
      setError('Failed to update lab');
    }
  };

  return (
    <div className="d-flex">
      <Sidebar links={links} />
      <div className="p-4 flex-grow-1">
        <h3>Manage Labs</h3>

        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        {loading ? (
          <p>Loading...</p>
        ) : labs.length === 0 ? (
          <p>No labs found.</p>
        ) : (
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>Lab Name</th>
                <th>City</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {labs.map((lab) => (
                <tr key={lab._id}>
                  <td>{lab.labName || lab.name}</td>
                  <td>{lab.labCity || 'N/A'}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-warning me-2"
                      onClick={() => handleEdit(lab)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleRemove(lab._id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Modal */}
        {showModal && (
          <div className="modal d-block" tabIndex="-1">
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Edit Lab</h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setShowModal(false)}
                  ></button>
                </div>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Lab Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={labName}
                      onChange={(e) => setLabName(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">City</label>
                    <input
                      type="text"
                      className="form-control"
                      value={labCity}
                      onChange={(e) => setLabCity(e.target.value)}
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleSave}
                  >
                    Save changes
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

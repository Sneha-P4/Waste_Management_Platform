import { useState, useEffect } from 'react';
import { Card, Row, Col, Button, Form, Table, Tabs, Tab, Modal } from 'react-bootstrap';
import api from '../api';
import './dashboardAdmin.css';
import SocialFeed from './SocialFeed';

function DashboardAdmin() {
  const [reports, setReports] = useState([]);
  const [accounts, setAccounts] = useState([]);
  
  // Image Modal state
  const [showModal, setShowModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState('');

  useEffect(() => {
    fetchReports();
    fetchAccounts();
  }, []);

  const fetchReports = async () => {
    try {
      const res = await api.get('reports/issues/');
      setReports(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchAccounts = async () => {
    try {
      const res = await api.get('accounts/users/');
      setAccounts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const assignWorker = async (reportId, e) => {
    e.preventDefault();
    const workerId = e.target.workerId.value;
    try {
      await api.post(`reports/issues/${reportId}/assign_worker/`, { worker_id: workerId });
      alert('Worker assigned successfully!');
      fetchReports();
    } catch (err) {
      alert('Failed to assign worker. Details: ' + JSON.stringify(err.response?.data || err));
    }
  };

  const removeReport = async (reportId) => {
    try {
      await api.delete(`reports/issues/${reportId}/`);
      alert('Report removed successfully.');
      fetchReports();
    } catch (err) {
      alert('Failed to remove report.');
    }
  };

  const handleImageClick = (imgURL) => {
    setSelectedImage(imgURL.startsWith('http') ? imgURL : `http://localhost:8000${imgURL}`);
    setShowModal(true);
  };

  return (
    <div>
      <h3 className="mb-4 text-secondary fw-bold">Admin Dashboard</h3>
      
      <Tabs defaultActiveKey="reports" className="mb-4">
        <Tab eventKey="reports" title="Manage Waste Reports">
          <div className="admin-table-container mt-3">
            <h5 className="mb-4 text-muted">All Waste Reports</h5>
            <Table hover className="admin-table align-middle">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Location</th>
                  <th>Before</th>
                  <th>After</th>
                  <th>Description</th>
                  <th>Reporter</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((report) => (
                  <tr key={report.id}>
                    <td data-label="ID" className="fw-bold text-muted">#{report.id}</td>
                    <td data-label="Location" className="fw-bold">{report.location}</td>
                    <td data-label="Before">
                      {report.image ? (
                        <img 
                          src={report.image.startsWith('http') ? report.image : `http://localhost:8000${report.image}`} 
                          alt="before" 
                          style={{width: '60px', height: '60px', objectFit: 'cover', borderRadius: '5px', cursor: 'pointer', transition: 'transform 0.2s'}} 
                          onClick={() => handleImageClick(report.image)}
                          onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
                          onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                          title="Click to enlarge"
                        />
                      ) : <span className="text-muted small fst-italic">None</span>}
                    </td>
                    <td data-label="After">
                      {report.cleaned_image ? (
                        <img 
                          src={report.cleaned_image.startsWith('http') ? report.cleaned_image : `http://localhost:8000${report.cleaned_image}`} 
                          alt="after" 
                          style={{width: '60px', height: '60px', objectFit: 'cover', borderRadius: '5px', border: '2px solid #198754', cursor: 'pointer', transition: 'transform 0.2s'}} 
                          onClick={() => handleImageClick(report.cleaned_image)}
                          onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
                          onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                          title="Click to enlarge"
                        />
                      ) : <span className="text-muted small fst-italic">Pending</span>}
                    </td>
                    <td data-label="Description">{report.description}</td>
                    <td data-label="Reporter">@{report.reporter_username}</td>
                    <td data-label="Status">
                      <span className={`badge ${report.status === 'CLEANED' ? 'bg-success' : report.status === 'ASSIGNED' ? 'bg-warning text-dark' : 'bg-danger'}`} style={{padding: '6px 10px'}}>
                        {report.status}
                      </span>
                    </td>
                    <td data-label="Actions">
                      {report.status === 'PENDING' && (
                        <Form onSubmit={(e) => assignWorker(report.id, e)} className="assign-form-group mb-2">
                          <Form.Select name="workerId" size="sm" required defaultValue="">
                            <option value="" disabled>Select Worker</option>
                            {accounts.filter(a => a.role === 'WORKER').map(w => (
                              <option key={w.id} value={w.id}>
                                {w.first_name ? `${w.first_name} ${w.last_name} (@${w.username})` : `@${w.username}`}
                              </option>
                            ))}
                          </Form.Select>
                          <Button type="submit" variant="primary" size="sm" className="assign-btn">Assign</Button>
                        </Form>
                      )}
                      <Button variant="outline-danger" size="sm" onClick={() => removeReport(report.id)} className="assign-btn w-100">Delete</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </Tab>
        
        <Tab eventKey="posts" title="Manage Community Posts">
           <div className="mt-3">
             <SocialFeed />
           </div>
        </Tab>
      </Tabs>

      {/* Full Resolution Image Popup Form */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered size="lg">
        <Modal.Header closeButton className="border-0 pb-0">
        </Modal.Header>
        <Modal.Body className="text-center p-3 pt-0">
          <img src={selectedImage} alt="Enlarged verification" className="img-fluid rounded" style={{maxHeight: '80vh', objectFit: 'contain', boxShadow: '0 10px 30px rgba(0,0,0,0.15)'}} />
        </Modal.Body>
      </Modal>

    </div>
  );
}

export default DashboardAdmin;

import { useState, useEffect } from 'react';
import { Card, Row, Col, Button, Form } from 'react-bootstrap';
import api from '../api';
import './dashboardWorker.css';

function DashboardWorker() {
  const [reports, setReports] = useState([]);
  const [cleaningImages, setCleaningImages] = useState({});

  useEffect(() => {
    fetchAssignedReports();
  }, []);

  const fetchAssignedReports = async () => {
    try {
      const res = await api.get('reports/issues/');
     
      setReports(res.data.filter(r => r.status === 'ASSIGNED' || r.status === 'CLEANED'));

    } catch (err) {
      console.error(err);
    }
  };

  const handleImageChange = (reportId, file) => {
    setCleaningImages(prev => ({...prev, [reportId]: file}));
  };

  const markCleaned = async (id) => {
    try {
      const formData = new FormData();
      formData.append('status', 'CLEANED');
      if (cleaningImages[id]) {
        formData.append('cleanedImage', cleaningImages[id]);
      }

      await api.post(`reports/issues/${id}/update_status/`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      fetchAssignedReports();
    } catch (err) {
      // show backend reason (401/403/400 etc)
      const msg = err?.response?.data?.error || err?.response?.data?.detail || err.message;
      alert('Failed to update status. ' + msg);
      console.error(err);
    }
  };

  return (
    <div>
      <h3 className="dashboard-worker-title">Worker Dashboard</h3>
      <h5 className="mb-4 text-muted">Your Assigned Cleaning Tasks</h5>
      <Row>
        {reports.map((report) => (
          <Col md={4} key={report.id} className="mb-3">
            <Card className="task-card h-100">
              {report.image && <img src={report.image.startsWith('http') ? report.image :          `http://localhost:8000${report.image}`} alt="Waste issue" className="w-100 report-img" style={{height: '200px', objectFit: 'cover'}} />}
              <Card.Body className="d-flex flex-column">
                <Card.Title className="fw-bold">{report.location}</Card.Title>
                <Card.Text className="text-secondary flex-grow-1">{report.description}</Card.Text>
                
                {report.cleaned_image && (
                   <div className="mt-2 mb-3">
                     <p className="small text-success fw-bold mb-1">After Cleaning Photo:</p>
                     <img src={report.cleaned_image.startsWith('http') ? report.cleaned_image : `http://localhost:8000${report.cleaned_image}`} alt="Cleaned" style={{height: '80px', width: '100px', objectFit: 'cover', borderRadius: '5px', border: '2px solid #198754'}} />
                   </div>
                )}

                <div className="d-flex justify-content-between align-items-center mt-3 border-top pt-3">
                  <span className={`badge ${report.status === 'CLEANED' ? 'bg-success' : 'bg-warning text-dark'}`} style={{padding: '8px 12px', fontSize: '0.8rem'}}>
                    {report.status}
                  </span>
                  {report.status !== 'CLEANED' && (
                    <div className="d-flex flex-column mt-2 w-50 ms-auto">
                      <Form.Control type="file" size="sm" className="mb-2" onChange={(e) => handleImageChange(report.id, e.target.files[0])} title="Upload Proof (optional)" />
                      <Button variant="success" size="sm" className="mark-clean-btn w-100 fw-bold" onClick={() => markCleaned(report.id)}>Mark Cleaned ✓</Button>
                    </div>
                  )}
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default DashboardWorker;

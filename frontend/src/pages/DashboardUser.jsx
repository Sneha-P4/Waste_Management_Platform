import { useState, useEffect } from 'react';
import { Form, Button, Card, Row, Col } from 'react-bootstrap';
import api from '../api';
import './dashboardUser.css';

function DashboardUser() {
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [image, setImage] = useState(null);
  const [reports, setReports] = useState([]);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const res = await api.get('reports/issues/');
      setReports(res.data);
    } catch (err) {
      const msg = err?.response?.data?.detail || err?.response?.data?.error || err.message;
      console.error('Failed to fetch reports:', msg);
    }
  };

  const handleReportSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('description', description);
    formData.append('location', location);
    if (image) formData.append('image', image);

    try {
      await api.post('reports/issues/', formData);
      alert('Report submitted successfully!');
      fetchReports();
      setDescription('');
      setLocation('');
      setImage(null);
    } catch (err) {
      alert('Failed to submit report. Error in forms.');
    }
  };

  return (
    <div>
      <Row>
        <Col md={5}>
          <Card className="p-4 mb-4 dashboard-user-card">
            <h4 style={{color: '#1d723d', fontWeight: 'bold'}}>Report a Waste Issue</h4>
            <br />
            <Form onSubmit={handleReportSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Location</Form.Label>
                <Form.Control type="text" value={location} onChange={(e) => setLocation(e.target.value)} required />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Description</Form.Label>
                <Form.Control as="textarea" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} required />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Image</Form.Label>
                <Form.Control type="file" onChange={(e) => setImage(e.target.files[0])} required />
              </Form.Group>
              <Button type="submit" variant="success" className="w-100">Submit Report</Button>
            </Form>
          </Card>
        </Col>
        <Col md={7}>
          <h4 style={{color: '#2c3e50', fontWeight: 'bold'}} className="mb-4">Your Recent Reports</h4>
          <Row>
            {reports.map((report) => (
              <Col md={6} key={report.id} className="mb-3">
                <Card className="report-item-card">
                  {report.image && <img src={report.image.startsWith('http') ? report.image : `http://localhost:8000${report.image}`} alt="Waste issue" className="w-100 report-img" />}
                  <Card.Body>
                    <Card.Title>{report.location}</Card.Title>
                    <Card.Text>{report.description}</Card.Text>
                    {report.cleaned_image && (
                       <div className="mt-2 mb-3">
                         <p className="small text-success fw-bold mb-1">Cleaned Resolution Photo:</p>
                         <img src={report.cleaned_image.startsWith('http') ? report.cleaned_image : `http://localhost:8000${report.cleaned_image}`} alt="Cleaned" style={{maxHeight: '150px', width: '100%', objectFit: 'cover', borderRadius: '5px', border: '2px solid #198754'}} />
                       </div>
                    )}
                    <h5><span className={`badge badge-status ${report.status === 'CLEANED' ? 'bg-success' : report.status === 'ASSIGNED' ? 'bg-warning text-dark' : 'bg-danger'}`}>
                      {report.status}
                    </span></h5>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Col>
      </Row>
    </div>
  );
}

export default DashboardUser;

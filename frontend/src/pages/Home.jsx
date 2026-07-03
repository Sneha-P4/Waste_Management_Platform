import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './home.css';

function Home() {
  const token = localStorage.getItem('access_token');
  const role = localStorage.getItem('role');

  return (
    <div className="home-wrapper">
      <div className="hero-section text-center text-white d-flex align-items-center justify-content-center">
        <Container>
          <h1 className="hero-title fw-bold mb-4">Cleaner Communities Start With You</h1>
          <p className="hero-subtitle mb-5">Join our platform to easily report waste, get it cleaned by professionals, and share environmental awareness.</p>
          {(!token || !role) ? (
            <div className="d-flex flex-column flex-sm-row justify-content-center align-items-center gap-3">
               <Button as={Link} to="/register" variant="success" size="lg" className="hero-btn px-5">Get Started</Button>
               <Button as={Link} to="/login" variant="outline-light" size="lg" className="hero-btn px-5">Login</Button>
            </div>
          ) : (
            role === 'USER' && (
              <Button as={Link} to="/dashboard/user" variant="success" size="lg" className="hero-btn px-5">Report an Issue Now</Button>
            )
          )}

        </Container>
      </div>

      <Container className="py-5 mt-4" id="services">
        <h2 className="text-center fw-bold mb-5 section-title">Our Platform Services</h2>
        <Row>
          <Col md={4} className="mb-4">
            <Card className="h-100 service-card text-center p-4 border-0 shadow-sm">
              <div className="service-icon mb-3"></div>
              <Card.Title className="fw-bold">Report Waste</Card.Title>
              <Card.Text className="text-muted">Easily snap a photo and describe the location. Our system handles the rest by routing it to an active worker.</Card.Text>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="h-100 service-card text-center p-4 border-0 shadow-sm">
              <div className="service-icon mb-3"></div>
              <Card.Title className="fw-bold">Fast Cleanups</Card.Title>
              <Card.Text className="text-muted">Dedicated workers receive instant notifications to clean up your reported issues safely and effectively.</Card.Text>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="h-100 service-card text-center p-4 border-0 shadow-sm">
              <div className="service-icon mb-3"></div>
              <Card.Title className="fw-bold">Community Feed</Card.Title>
              <Card.Text className="text-muted">Share awareness posts, engage with your neighbors, and build a stronger, eco-friendly community.</Card.Text>
            </Card>
          </Col>
        </Row>
      </Container>

      <Container className="py-5 mb-5" id="about">
        <Row className="align-items-center">
          <Col md={6} className="mb-4 mb-md-0">
            <h2 className="fw-bold mb-4 section-title">About Us</h2>
            <p className="fs-5 text-secondary" style={{lineHeight: '1.8'}}>
              Waste management is a major environmental challenge. Our platform connects dedicated citizens with authorized cleaning personnel to ensure rapid resolution of waste-related issues in local neighborhoods. 
            </p>
            <p className="fs-5 text-secondary" style={{lineHeight: '1.8'}}>
              By integrating real-time reporting with social interactions, we foster environmental responsibility and create cleaner, healthier living spaces for everyone.
            </p>
          </Col>
          <Col md={6} className="text-center">
            <div className="about-image-placeholder w-100 d-flex justify-content-center align-items-center text-white" style={{borderRadius: '25px', boxShadow: '0 10px 30px rgba(0,0,0,0.15)'}}>
               <h1 className="fw-bold px-4"> Recycle & Renew </h1>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Home;

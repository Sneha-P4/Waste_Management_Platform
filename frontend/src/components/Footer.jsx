import { Container, Row, Col } from 'react-bootstrap';
import './footer.css';

function Footer() {
  return (
    <footer className="premium-footer mt-5">
      <Container>
        <Row className="align-items-center">
          <Col md={6} className="mb-3 mb-md-0">
            <span className="footer-brand">WasteManager</span>
            <p className="footer-text mb-0">Building cleaner and greener communities together.</p>
          </Col>
          <Col md={6} className="text-md-end text-center">
            <p className="footer-text mb-0">
              &copy; {new Date().getFullYear()} Waste Management Platform.<br />
              All rights reserved. <a href="#" className="footer-link">Privacy Policy</a>
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;

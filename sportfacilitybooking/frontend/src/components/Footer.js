import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer mt-5 py-4 bg-dark text-white">
      <Container>
        <Row className="mb-4">
          <Col md={3} sm={6} className="mb-3">
            <h5 className="fw-bold">Sport Booking</h5>
            <p className="text-muted">
              Ứng dụng đặt sân thể thao trực tuyến hàng đầu Việt Nam
            </p>
          </Col>
          <Col md={3} sm={6} className="mb-3">
            <h6 className="fw-bold">Hỗ Trợ</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-muted text-decoration-none">Liên hệ</a></li>
              <li><a href="#" className="text-muted text-decoration-none">FAQ</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Hướng dẫn</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Khiếu nại</a></li>
            </ul>
          </Col>
          <Col md={3} sm={6} className="mb-3">
            <h6 className="fw-bold">Chính Sách</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-muted text-decoration-none">Điều khoản</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Bảo mật</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Quy định</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Trở thành chủ sân</a></li>
            </ul>
          </Col>
          <Col md={3} sm={6} className="mb-3">
            <h6 className="fw-bold">Liên Hệ</h6>
            <p className="text-muted">
              <i className="bi bi-telephone"></i> Hotline: 0392611076
            </p>
            <p className="text-muted">
              <i className="bi bi-envelope"></i> Email: sportvn@gmail.com
            </p>
            <div className="social-links">
              <a href="#" className="text-muted me-2"><i className="bi bi-facebook"></i></a>
              <a href="#" className="text-muted me-2"><i className="bi bi-twitter"></i></a>
              <a href="#" className="text-muted me-2"><i className="bi bi-instagram"></i></a>
            </div>
          </Col>
        </Row>
        <hr className="bg-secondary" />
        <Row>
          <Col md={6} className="text-muted">
            <p className="mb-0">&copy; 2026 Sport Booking. Bản quyền thuộc về Group 6.</p>
          </Col>
          <Col md={6} className="text-end text-muted">
            <p className="mb-0">Phiên bản 1.0 | Được phát triển bởi Group 6</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;

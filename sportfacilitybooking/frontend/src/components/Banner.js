import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import './Banner.css';

const Banner = () => {
  const navigate = useNavigate();

  return (
    <div className="banner-section">
      <div className="banner-overlay"></div>
      <Container className="h-100">
        <Row className="h-100 align-items-center">
          <Col lg={6} className="banner-content">
            <h1 className="banner-title">Đặt Sân Thể Thao Dễ Dàng</h1>
            <p className="banner-subtitle">
              Tìm và đặt sân yêu thích của bạn trong vài nhấp chuột. Hàng nghìn sân thể thao tại Việt Nam đang chờ đón bạn.
            </p>
            <div className="banner-buttons">
              <Button 
                className="btn-banner-primary me-3"
                onClick={() => navigate('/')}
              >
                Tìm Sân Ngay
              </Button>
              <Button 
                className="btn-banner-secondary"
                onClick={() => navigate('/register')}
              >
                Đăng Ký Ngay
              </Button>
            </div>
          </Col>
          <Col lg={6} className="text-center banner-image">
            <div className="banner-icon"></div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Banner;

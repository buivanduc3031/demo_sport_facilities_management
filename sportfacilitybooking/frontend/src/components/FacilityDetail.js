import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Spinner, Alert, Badge } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import facilityService from '../services/facilityService';
import courtService from '../services/courtService';
import reviewService from '../services/reviewService';

const FacilityDetail = () => {
  const { id } = useParams();
  const [facility, setFacility] = useState(null);
  const [courts, setCourts] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadFacilityDetails();
  }, [id]);

  const loadFacilityDetails = async () => {
    try {
      setLoading(true);

      // Lấy chi tiết sân
      const facilityRes = await facilityService.getFacilityDetail(id);
      setFacility(facilityRes.data.data || facilityRes.data);

      // Lấy danh sách sân trong cơ sở
      const courtsRes = await courtService.getCourtsByFacility(id);
      setCourts(courtsRes.data.data || courtsRes.data || []);

      // Lấy danh sách review
      const reviewsRes = await reviewService.getReviewsByFacility(id, 0, 10);
      setReviews(reviewsRes.data?.data?.content || reviewsRes.data?.content || []);

      setError('');
    } catch (err) {
      setError('Không thể tải thông tin sân');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Đang tải...</span>
        </Spinner>
      </Container>
    );
  }

  if (error || !facility) {
    return (
      <Container className="py-5">
        <Alert variant="danger">{error || 'Không tìm thấy sân'}</Alert>
        <Link to="/">
          <Button variant="primary">Quay lại danh sách</Button>
        </Link>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Link to="/" className="mb-3 d-inline-block">
        <Button variant="outline-secondary">Quay lại</Button>
      </Link>

      {/* Facility Info */}
      <Card className="mb-4 shadow-sm">
        <Card.Body>
          <Row>
            <Col md={8}>
              <h1>{facility.name}</h1>
              <p className="text-muted">Địa chỉ: {facility.address}, {facility.district}</p>
              <p className="text-muted">Thành phố: {facility.city}</p>
              <p>
                <strong>Số điện thoại:</strong> {facility.phone}
              </p>
              <p>
                <strong>Trạng thái:</strong>{' '}
                <Badge bg={facility.status === 'APPROVED' ? 'success' : 'warning'}>
                  {facility.status === 'APPROVED' ? 'Đã duyệt' : 'Chờ duyệt'}
                </Badge>
              </p>
              <p>
                <strong>Đánh giá:</strong> {facility.avgRating ? `${facility.avgRating.toFixed(2)}/5` : 'Chưa có'} ({facility.totalReviews || 0} đánh giá)
              </p>
              {facility.description && (
                <p className="mt-3">
                  <strong>Mô tả:</strong> {facility.description}
                </p>
              )}
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Courts */}
      <h2 className="mb-3">Danh Sách Sân</h2>
      {courts.length === 0 ? (
        <Alert variant="info">Không có sân nào trong cơ sở này</Alert>
      ) : (
        <Row>
          {courts.map((court) => (
            <Col md={6} className="mb-3" key={court.id}>
              <Card 
                className="shadow-sm h-100 d-flex flex-column"
                style={{ minHeight: '380px' }}
              >
                <Card.Body className="d-flex flex-column">
                  <div>
                    <Card.Title className="mb-3">{court.name}</Card.Title>
                    
                    <Card.Text className="mb-2">
                      <strong>Mô tả:</strong> 
                      <br />
                      {court.description || '(Không có mô tả)'}
                    </Card.Text>

                    <Card.Text className="mb-2">
                      <strong>Loại mặt sân:</strong> {court.surfaceType || '(Không rõ)'}
                    </Card.Text>

                    <Card.Text className="mb-2">
                      <strong>Loại:</strong> {court.isIndoor ? 'Trong nhà' : 'Ngoài trời'}
                    </Card.Text>

                    <Card.Text className="mb-3">
                      <Badge bg={court.isActive ? 'success' : 'secondary'}>
                        {court.isActive ? 'Có sẵn' : 'Không có sẵn'}
                      </Badge>
                    </Card.Text>
                  </div>

                  <div className="d-grid gap-2 mt-auto">
                    {court.isActive ? (
                      <>
                        <Link to={`/booking/${court.id}`}>
                          <Button variant="success" className="w-100">
                            Đặt sân này
                          </Button>
                        </Link>
                        <Link to={`/booking/${court.id}?deferPayment=1`}>
                          <Button variant="outline-primary" className="w-100">
                            Thêm vào sân của tôi
                          </Button>
                        </Link>
                      </>
                    ) : (
                      <Button
                        variant="secondary"
                        className="w-100 booking-btn-disabled"
                        disabled
                        aria-disabled="true"
                      >
                        Sân đang đóng
                      </Button>
                    )}
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}

      {/* Reviews */}
      <h2 className="mt-5 mb-3">Đánh giá ({reviews.length})</h2>
      {reviews.length === 0 ? (
        <Alert variant="info">Chưa có đánh giá nào</Alert>
      ) : (
        <div>
          {reviews.map((review) => (
            <Card className="mb-3 shadow-sm" key={review.id}>
              <Card.Body>
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <strong>{review.customerName || 'Khách hàng'}</strong>
                    {review.courtName && (
                      <div className="text-muted small mt-1">
                        Sân: {review.courtName}
                      </div>
                    )}
                    <div className="mt-2">
                      {[...Array(5)].map((_, i) => {
                        const ratingNum = parseInt(review.rating) || 0;
                        return (
                          <span key={i} style={{ color: i < ratingNum ? '#ffc107' : '#ddd', fontSize: '18px' }}>
                          </span>
                        );
                      })}
                      <span className="ms-2 fw-bold">{review.rating}/5</span>
                    </div>
                  </div>
                  <small className="text-muted">
                    {review.createdAt ? new Date(review.createdAt).toLocaleDateString('vi-VN') : 'N/A'}
                  </small>
                </div>
                <p className="mt-3 mb-0">{review.comment}</p>
                {review.ownerReply && (
                  <div className="mt-3 p-3 bg-light border-left" style={{ borderLeft: '3px solid #007bff' }}>
                    <strong className="text-primary">Phản hồi từ chủ sân:</strong>
                    <p className="mt-2 mb-0">{review.ownerReply}</p>
                  </div>
                )}
              </Card.Body>
            </Card>
          ))}
        </div>
      )}
    </Container>
  );
};

export default FacilityDetail;

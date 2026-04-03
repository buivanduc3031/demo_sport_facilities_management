import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form, Spinner, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import facilityService from '../services/facilityService';

const FacilityList = () => {
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const unwrapApiResponse = (response, fallbackMessage) => {
    const body = response?.data;
    if (body && typeof body.success === 'boolean') {
      if (!body.success) {
        throw new Error(body.message || fallbackMessage || 'Yeu cau that bai');
      }
      return body.data;
    }
    return body?.data || body;
  };

  const canGoPrev = page > 0;
  const canGoNext = totalPages > 0 && page < totalPages - 1;

  useEffect(() => {
    loadFacilities();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, search]);

  const loadFacilities = async () => {
    try {
      setLoading(true);
      const response = await facilityService.getFacilities(page, 6, search);
      const payload = unwrapApiResponse(response, 'Khong the tai danh sach san') || {};
      const facilityList = payload.content || payload || [];
      setFacilities(Array.isArray(facilityList) ? facilityList : []);
      setTotalPages(payload.totalPages || 0);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Không thể tải danh sách sân');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(0);
  };

  const handleNextPage = () => {
    if (!loading && canGoNext) {
      setPage((prev) => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (!loading && canGoPrev) {
      setPage((prev) => prev - 1);
    }
  };

  return (
    <Container className="py-5">
      <h1 className="mb-4">Danh Sách Sân</h1>

      {/* Search Bar */}
      <Form onSubmit={handleSearch} className="mb-4">
        <Form.Group>
          <div className="input-group">
            <Form.Control
              placeholder="Tìm kiếm sân..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Button variant="outline-secondary" type="submit">
              Tìm kiếm
            </Button>
          </div>
        </Form.Group>
      </Form>

      {error && <Alert variant="danger">{error}</Alert>}

      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Đang tải...</span>
          </Spinner>
        </div>
      ) : facilities.length === 0 ? (
        <Alert variant="info">Không tìm thấy sân nào</Alert>
      ) : (
        <>
          <Row>
            {facilities.map((facility) => (
              <Col md={4} className="mb-4" key={facility.id}>
                <Card className="h-100 shadow-sm">
                  <Card.Body>
                    <Card.Title>{facility.name}</Card.Title>
                    <Card.Text className="text-muted">
                      Địa chỉ: {facility.address}
                    </Card.Text>
                    <Card.Text>
                      <strong>Công ty:</strong> {facility.companyName}
                    </Card.Text>
                    <Card.Text>
                      <strong>SĐT:</strong> {facility.phone}
                    </Card.Text>
                    <Card.Text>
                      <strong>Đánh giá:</strong> {facility.rating || 'N/A'}
                    </Card.Text>
                  </Card.Body>
                  <Card.Footer className="bg-white">
                    <Link to={`/facility/${facility.id}`}>
                      <Button variant="primary" className="w-100">
                        Xem chi tiết
                      </Button>
                    </Link>
                  </Card.Footer>
                </Card>
              </Col>
            ))}
          </Row>

          {/* Pagination */}
          <nav className="mt-4">
            <ul className="pagination justify-content-center">
              <li className={`page-item ${!canGoPrev ? 'disabled' : ''}`}>
                <Button
                  variant="light"
                  onClick={handlePrevPage}
                  disabled={!canGoPrev || loading}
                >
                  Trước
                </Button>
              </li>
              <li className="page-item active mx-2">
                <span className="page-link">
                  Trang {totalPages === 0 ? 0 : page + 1} / {totalPages}
                </span>
              </li>
              <li
                className={`page-item ${!canGoNext ? 'disabled' : ''}`}
              >
                <Button
                  variant="light"
                  onClick={handleNextPage}
                  disabled={!canGoNext || loading}
                >
                  Tiếp
                </Button>
              </li>
            </ul>
          </nav>
        </>
      )}
    </Container>
  );
};

export default FacilityList;

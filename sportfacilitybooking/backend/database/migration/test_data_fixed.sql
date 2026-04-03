-- Script INSERT dữ liệu test với BCrypt hash chính xác
-- Password: Password123!
-- Hash được generate bằng BCryptPasswordEncoder

SET IDENTITY_INSERT users ON;

DELETE FROM users WHERE id IN (1,2,3,4,5,6);

INSERT INTO users (id, full_name, email, password_hash, phone, role, is_active, avatar_url, created_at)
VALUES
    -- ADMIN
    (1,  N'Admin Hệ Thống',
         'admin@sportbook.vn',
         '$2a$10$gPBmavPCMFH2T6h1QqOFx.EQU/SVWn6OQYphgrDIw1iBx9b.2pN3C',
         '0800000001', 'ADMIN', 1, NULL, '2025-01-01 00:00:00'),

    -- OWNERS
    (2,  N'Lê Hoàng Minh',
         'minh.le@gmail.com',
         '$2a$10$gPBmavPCMFH2T6h1QqOFx.EQU/SVWn6OQYphgrDIw1iBx9b.2pN3C',
         '0923456789', 'OWNER', 1,
         'https://cdn.sportbook.vn/avatars/owner1.jpg',
         '2025-01-15 10:00:00'),

    (3,  N'Phạm Quốc Dũng',
         'dung.pham@gmail.com',
         '$2a$10$gPBmavPCMFH2T6h1QqOFx.EQU/SVWn6OQYphgrDIw1iBx9b.2pN3C',
         '0934567890', 'OWNER', 1,
         'https://cdn.sportbook.vn/avatars/owner2.jpg',
         '2025-01-18 11:00:00'),

    -- CUSTOMERS
    (4,  N'Nguyễn Văn An',
         'an.nguyen@gmail.com',
         '$2a$10$gPBmavPCMFH2T6h1QqOFx.EQU/SVWn6OQYphgrDIw1iBx9b.2pN3C',
         '0901234567', 'CUSTOMER', 1,
         'https://cdn.sportbook.vn/avatars/cust1.jpg',
         '2025-01-20 08:00:00'),

    (5,  N'Trần Thị Bình',
         'binh.tran@gmail.com',
         '$2a$10$gPBmavPCMFH2T6h1QqOFx.EQU/SVWn6OQYphgrDIw1iBx9b.2pN3C',
         '0912345678', 'CUSTOMER', 1,
         'https://cdn.sportbook.vn/avatars/cust2.jpg',
         '2025-01-22 09:30:00'),

    -- CUSTOMER bị khóa (test TC-006)
    (6,  N'Vũ Thành Long',
         'long.vu@gmail.com',
         '$2a$10$gPBmavPCMFH2T6h1QqOFx.EQU/SVWn6OQYphgrDIw1iBx9b.2pN3C',
         '0945678901', 'CUSTOMER', 0,
         NULL,
         '2025-01-25 14:00:00');

SET IDENTITY_INSERT users OFF;
GO

-- Verify
SELECT id, email, full_name, role, is_active FROM users ORDER BY id;
GO

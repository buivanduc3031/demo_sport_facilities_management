-- Clear all old bookings to start fresh with corrected owner_id logic
DELETE FROM bookings;

-- Reset identity seed for bookings table
DBCC CHECKIDENT ('bookings', RESEED, 0);

-- Verify the table is empty
-- SELECT COUNT(*) as booking_count FROM bookings;


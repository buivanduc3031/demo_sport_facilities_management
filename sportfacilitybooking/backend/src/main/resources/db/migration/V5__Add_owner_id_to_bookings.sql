-- Add owner_id column to bookings table
ALTER TABLE bookings 
ADD owner_id BIGINT NOT NULL DEFAULT 0;

-- Update existing bookings with owner_id from courts -> facilities relationship
UPDATE bookings b
SET owner_id = (
    SELECT f.owner_id 
    FROM courts c
    INNER JOIN facilities f ON c.facility_id = f.id
    WHERE b.court_id = c.id
);

-- Add foreign key constraint
ALTER TABLE bookings
ADD CONSTRAINT fk_bookings_owner_id 
FOREIGN KEY (owner_id) REFERENCES users(id);

-- Create index for faster queries
CREATE INDEX idx_bookings_owner_id_status ON bookings(owner_id, status);

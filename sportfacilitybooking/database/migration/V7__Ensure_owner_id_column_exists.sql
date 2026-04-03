SET ANSI_NULLS ON;
SET QUOTED_IDENTIFIER ON;

-- Ensure bookings.owner_id exists and is usable across old/new databases
IF COL_LENGTH('dbo.bookings', 'owner_id') IS NULL
BEGIN
    EXEC('ALTER TABLE dbo.bookings ADD owner_id BIGINT NULL;');
END;

-- Backfill owner_id from courts -> facilities whenever possible
IF COL_LENGTH('dbo.bookings', 'owner_id') IS NOT NULL
BEGIN
    EXEC('
        UPDATE b
        SET b.owner_id = f.owner_id
        FROM dbo.bookings b
        INNER JOIN dbo.courts c ON b.court_id = c.id
        INNER JOIN dbo.facilities f ON c.facility_id = f.id
        WHERE b.owner_id IS NULL OR b.owner_id <> f.owner_id;
    ');
END;

-- Add FK only when all non-null owner_id values are valid
DECLARE @hasInvalidOwnerId INT = 0;

IF COL_LENGTH('dbo.bookings', 'owner_id') IS NOT NULL
BEGIN
    EXEC sp_executesql
        N'SELECT @cnt = COUNT(1)
          FROM dbo.bookings b
          LEFT JOIN dbo.users u ON b.owner_id = u.id
          WHERE b.owner_id IS NOT NULL AND u.id IS NULL;',
        N'@cnt INT OUTPUT',
        @cnt = @hasInvalidOwnerId OUTPUT;
END;

IF COL_LENGTH('dbo.bookings', 'owner_id') IS NOT NULL
   AND NOT EXISTS (
       SELECT 1
       FROM sys.foreign_keys
       WHERE name = 'fk_bookings_owner_id'
   )
   AND @hasInvalidOwnerId = 0
BEGIN
    EXEC('
        ALTER TABLE dbo.bookings WITH CHECK
        ADD CONSTRAINT fk_bookings_owner_id
        FOREIGN KEY (owner_id) REFERENCES dbo.users(id);
    ');
END;

-- Add index for owner booking lookup if missing
IF COL_LENGTH('dbo.bookings', 'owner_id') IS NOT NULL
   AND NOT EXISTS (
       SELECT 1
       FROM sys.indexes
       WHERE name = 'idx_bookings_owner_id_status'
         AND object_id = OBJECT_ID('dbo.bookings')
   )
BEGIN
    EXEC('CREATE INDEX idx_bookings_owner_id_status ON dbo.bookings(owner_id, status);');
END;

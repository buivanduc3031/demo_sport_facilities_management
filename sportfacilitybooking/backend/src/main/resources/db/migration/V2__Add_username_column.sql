-- Add username column to users table
ALTER TABLE users ADD username NVARCHAR(50) NULL;
ALTER TABLE users ADD CONSTRAINT UQ_Username_V2 UNIQUE (username);
GO

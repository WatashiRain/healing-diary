BEGIN TRY

BEGIN TRAN;

-- CreateTable
CREATE TABLE [dbo].[User] (
    [id] INT NOT NULL IDENTITY(1,1),
    [username] VARCHAR(100) NOT NULL,
    [password] VARCHAR(255) NOT NULL,
    [createdAt] DATETIME2 NOT NULL CONSTRAINT [User_createdAt_df] DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT [User_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [User_username_key] UNIQUE NONCLUSTERED ([username])
);

-- CreateTable
CREATE TABLE [dbo].[DiaryEntry] (
    [id] INT NOT NULL IDENTITY(1,1),
    [title] VARCHAR(255),
    [content] NVARCHAR(max) NOT NULL,
    [mood] VARCHAR(50) NOT NULL,
    [weather] VARCHAR(50),
    [isLocked] BIT NOT NULL CONSTRAINT [DiaryEntry_isLocked_df] DEFAULT 0,
    [passwordPin] NVARCHAR(1000),
    [isHidden] BIT NOT NULL CONSTRAINT [DiaryEntry_isHidden_df] DEFAULT 0,
    [createdAt] DATETIME2 NOT NULL CONSTRAINT [DiaryEntry_createdAt_df] DEFAULT CURRENT_TIMESTAMP,
    [updatedAt] DATETIME2 NOT NULL,
    [userId] INT NOT NULL,
    CONSTRAINT [DiaryEntry_pkey] PRIMARY KEY CLUSTERED ([id])
);

-- AddForeignKey
ALTER TABLE [dbo].[DiaryEntry] ADD CONSTRAINT [DiaryEntry_userId_fkey] FOREIGN KEY ([userId]) REFERENCES [dbo].[User]([id]) ON DELETE CASCADE ON UPDATE CASCADE;

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH

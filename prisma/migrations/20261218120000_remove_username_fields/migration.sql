-- Drop the username plugin fields now that accounts use email and phone sign-in.
ALTER TABLE "user"
DROP COLUMN "displayUsername",
DROP COLUMN "username";

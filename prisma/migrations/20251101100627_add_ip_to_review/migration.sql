-- AlterTable
ALTER TABLE "Review" ADD COLUMN     "ip" TEXT,
ADD COLUMN     "isApproved" BOOLEAN NOT NULL DEFAULT false;

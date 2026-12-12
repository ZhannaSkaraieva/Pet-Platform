/*
  Warnings:

  - You are about to drop the column `userProfileId` on the `Post` table. All the data in the column will be lost.
  - Added the required column `petId` to the `Post` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Post" DROP CONSTRAINT "Post_userProfileId_fkey";

-- DropIndex
DROP INDEX "Post_userProfileId_idx";

-- AlterTable
ALTER TABLE "Post" DROP COLUMN "userProfileId",
ADD COLUMN     "petId" INTEGER NOT NULL;

-- CreateIndex
CREATE INDEX "Post_petId_idx" ON "Post"("petId");

-- AddForeignKey
ALTER TABLE "Post" ADD CONSTRAINT "Post_petId_fkey" FOREIGN KEY ("petId") REFERENCES "Pet"("id") ON DELETE CASCADE ON UPDATE CASCADE;

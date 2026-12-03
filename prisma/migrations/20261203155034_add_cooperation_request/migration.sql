-- CreateTable
CREATE TABLE "CooperationRequest" (
    "id" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "email" TEXT,
    "cooperationType" TEXT NOT NULL,
    "skills" TEXT,
    "province" TEXT,
    "city" TEXT,
    "description" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "adminNote" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CooperationRequest_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "CooperationRequest_status_idx" ON "CooperationRequest"("status");

-- CreateIndex
CREATE INDEX "CooperationRequest_phone_idx" ON "CooperationRequest"("phone");

-- CreateIndex
CREATE INDEX "CooperationRequest_createdAt_idx" ON "CooperationRequest"("createdAt");

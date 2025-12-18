-- CreateTable
CREATE TABLE "makes" (
    "make_id" INTEGER NOT NULL,
    "make_name" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "makes_pkey" PRIMARY KEY ("make_id")
);

-- CreateTable
CREATE TABLE "vehicle_types" (
    "type_id" INTEGER NOT NULL,
    "type_name" TEXT NOT NULL,
    "make_id" INTEGER NOT NULL,

    CONSTRAINT "vehicle_types_pkey" PRIMARY KEY ("type_id")
);

-- CreateIndex
CREATE INDEX "vehicle_types_make_id_idx" ON "vehicle_types"("make_id");

-- AddForeignKey
ALTER TABLE "vehicle_types" ADD CONSTRAINT "vehicle_types_make_id_fkey" FOREIGN KEY ("make_id") REFERENCES "makes"("make_id") ON DELETE CASCADE ON UPDATE CASCADE;

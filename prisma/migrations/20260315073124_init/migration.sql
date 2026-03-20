-- CreateTable
CREATE TABLE "pp_student_tb" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "gender" TEXT NOT NULL,
    "email" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "pp_student_tb_id_key" ON "pp_student_tb"("id");

-- CreateIndex
CREATE UNIQUE INDEX "pp_student_tb_email_key" ON "pp_student_tb"("email");

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_assignments" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "user_id" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "class" TEXT NOT NULL,
    "dueDate" TEXT NOT NULL,
    "visibility" TEXT NOT NULL DEFAULT 'Private',
    "status" TEXT NOT NULL DEFAULT 'Not started',
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "assignments_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_assignments" ("class", "created_at", "description", "dueDate", "id", "status", "title", "user_id", "visibility") SELECT "class", "created_at", "description", "dueDate", "id", "status", "title", "user_id", "visibility" FROM "assignments";
DROP TABLE "assignments";
ALTER TABLE "new_assignments" RENAME TO "assignments";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

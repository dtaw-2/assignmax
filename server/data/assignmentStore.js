// reads and writes assignments in SQLite instead of a temporary array
import { prisma, rows, run } from "../db.js";

// keep the inherited frontend's field names without changing the new schema
const columns = 'id, user_id, title, "class", CAST(dueDate AS TEXT) AS dueDate, status';
function formatAssignment(a) {
  if (!a) return undefined;
  const date = /^-?\d+$/.test(a.dueDate)
    ? new Date(Number(a.dueDate)).toISOString() : a.dueDate;
  return {
    id: Number(a.id), userId: Number(a.user_id), name: a.title,
    course: a.class, dueDate: String(date).slice(0, 10),
    completed: a.status === "Completed"
  };
}

export async function getAll(userId) {
  const data = await rows(`SELECT ${columns} FROM assignments WHERE user_id = ? ORDER BY id`, [userId]);
  return data.map(formatAssignment);
}

export async function getById(id) {
  const data = await rows(`SELECT ${columns} FROM assignments WHERE id = ?`, [id]);
  return formatAssignment(data[0]);
}

export async function insert(data, userId) {
  const result = await rows(`INSERT INTO assignments
    (user_id, title, description, "class", dueDate, visibility, status)
    VALUES (?, ?, ?, ?, ?, ?, ?) RETURNING ${columns}`,
    [userId, data.name, "", data.course, new Date(data.dueDate).toISOString(),
      "Private", data.completed ? "Completed" : "Not started"]);
  return formatAssignment(result[0]);
}

export async function update(id, changes, userId) {
  const result = await rows(`UPDATE assignments SET
    title = COALESCE(?, title), "class" = COALESCE(?, "class"),
    dueDate = COALESCE(?, dueDate), status = COALESCE(?, status)
    WHERE id = ? AND user_id = ? RETURNING ${columns}`,
    [changes.name ?? null, changes.course ?? null,
      changes.dueDate ? new Date(changes.dueDate).toISOString() : null,
      changes.completed === undefined ? null : (changes.completed ? "Completed" : "Not started"),
      id, userId]);
  return formatAssignment(result[0]);
}

export async function remove(id, userId) {
  // remove folder links and assignment together, only for the owner
  return await prisma.$transaction(async (tx) => {
    await run(`DELETE FROM folder_items WHERE assignment_id = ? AND EXISTS
      (SELECT 1 FROM assignments WHERE id = ? AND user_id = ?)`, [id, id, userId], tx);
    const deleted = await run("DELETE FROM assignments WHERE id = ? AND user_id = ?", [id, userId], tx);
    return deleted > 0;
  });
}

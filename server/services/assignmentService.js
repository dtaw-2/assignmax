import * as store from "../data/assignmentStore.js";
import { HttpError } from "../errors.js";

function validDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + "T00:00:00Z");
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function validateFields(input, requireAll) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new HttpError(400, "Request body must be a JSON object");
  }
  const fields = {}, clean = {};
  for (const [key, label] of [["name", "Name"], ["course", "Course"]]) {
    if (input[key] === undefined) {
      if (requireAll) fields[key] = label + " is required";
    } else if (typeof input[key] !== "string" || !input[key].trim()) {
      fields[key] = label + " must be a non-empty string";
    } else clean[key] = input[key].trim();
  }
  if (input.dueDate === undefined) {
    if (requireAll) fields.dueDate = "Due date is required";
  } else if (!validDate(input.dueDate)) {
    fields.dueDate = "Due date must be a valid date in YYYY-MM-DD format";
  } else clean.dueDate = input.dueDate;
  if (input.completed !== undefined) {
    if (typeof input.completed !== "boolean") fields.completed = "Completed must be true or false";
    else clean.completed = input.completed;
  }
  if (Object.keys(fields).length) throw new HttpError(400, "Validation failed", fields);
  return clean;
}

export function parseId(raw) {
  const id = Number(raw);
  if (!/^[1-9]\d*$/.test(raw) || !Number.isSafeInteger(id)) throw new HttpError(400, "Invalid id");
  return id;
}

function checkUser(userId) {
  if (!Number.isSafeInteger(userId) || userId <= 0) throw new HttpError(401, "Authentication required");
}

export async function listAssignments(status, userId) {
  checkUser(userId);
  if (status !== undefined && status !== "active" && status !== "completed") {
    throw new HttpError(400, "status must be 'active' or 'completed'");
  }
  const list = await store.getAll(userId);
  if (status === "active") return list.filter(a => !a.completed);
  if (status === "completed") return list.filter(a => a.completed);
  return list;
}

export async function getAssignment(id, userId) {
  checkUser(userId);
  const assignment = await store.getById(id);
  if (!assignment) throw new HttpError(404, "Assignment not found");
  if (assignment.userId !== userId) throw new HttpError(403, "Access denied");
  return assignment;
}

export async function createAssignment(body, userId) {
  checkUser(userId);
  return await store.insert({ completed: false, ...validateFields(body, true) }, userId);
}

export async function updateAssignment(id, body, userId) {
  await getAssignment(id, userId);
  const clean = validateFields(body, false);
  if (!Object.keys(clean).length) throw new HttpError(400, "Request body must include at least one assignment field");
  const updated = await store.update(id, clean, userId);
  if (!updated) throw new HttpError(404, "Assignment not found");
  return updated;
}

export async function deleteAssignment(id, userId) {
  await getAssignment(id, userId);
  if (!await store.remove(id, userId)) throw new HttpError(404, "Assignment not found");
}

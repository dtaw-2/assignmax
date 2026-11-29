import app from "./app.js";
import { insert } from "./data/assignmentStore.js";

// the vite dev server forwards /api requests to this port (3001)
const PORT = 3001;

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});

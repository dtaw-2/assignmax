import { Link } from "react-router-dom";

// shown when the url doesn't match any existing page
export default function NotFoundPage() {
  return (
    <section className="flex center">
      <div className="card p-2 text-center">
        <i className="fa-solid fa-triangle-exclamation text-xl"></i>
      <h2>Page not found</h2>
      <p>That page doesn't exist.</p>
      <p>
        <Link to="/">Back to My Assignments</Link>
        </p>
      </div>
    </section>
  );
}

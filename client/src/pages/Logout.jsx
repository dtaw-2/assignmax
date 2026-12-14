import { Link } from "react-router-dom";

// shown when the url doesn't match any existing page
export default function Logout() {
  return (
    <section className="flex center">
      <div className="card p-2 text-center">
        <i className="fa-solid fa-face-sad-tear text-xl"></i>
      <h2>Sad to see you go</h2>
      <p>You have been succesfully logged out</p>
      <p>
        <Link to="/">Log back in!</Link>
        </p>
      </div>
    </section>
  );
}

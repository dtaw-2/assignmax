import react from "react";
import Logo from "../assets/Logo.png"
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <>

      <div className="center-landing">
        <div className="flex gap-1">
          <Link to="/register"><button className="landing-btn gap-1">Join <i className="fa-solid fa-arrow-right-long"></i></button></Link>
          <Link to="/login"><button>Already a user?</button></Link>
        </div>
      </div>
    </>
  );
}

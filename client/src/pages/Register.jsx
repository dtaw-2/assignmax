import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/AuthContext.jsx";

export default function Register() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);
  const { getUser } = useUser();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirm: "",
  });

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.username.trim() === "") {
      setError("Username cannot be empty");
      return;
    }

    if (form.email.trim() === "") {
      setError("E-mail cannot be empty");
      return;
    }

    if (form.password.trim() === "") {
      setError("Password cannot be empty");
      return;
    }

    if (form.confirm.trim() === "") {
      setError("Confirm password cannot be empty");
      return;
    }

    if (form.password !== form.confirm) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username: form.username, email: form.email, password: form.password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(
            data.error?.message ||
            data.error ||
            "Registration failed"
        );
        return;
      }

      setSuccess(data.success);
      await getUser();
      navigate("/dashboard");

    } catch (err) {
      console.error("Error: ", err);
      setError("Unable to register. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="flex mx-auto">
        <div className="w-full max-w-md">
          {error && (
            <div className="error message" role="alert">
              <div className="text-sm">{error}</div>
            </div>
            ) || success && (
              <>
                <div className="success message" role="alert">
                  <div className="text-sm">{success}</div>
                </div>
              </>
          )}
        <div className="card p-3">
          <h3>Register</h3>
          <input className="form-control mb-1" placeholder="Username" name="username" value={ form.username } onChange={handleFormChange} type="text" />
          <input className="form-control mb-1" placeholder="E-mail" name="email" value={ form.email } onChange={handleFormChange} type="email" />
          <input className="form-control mb-1" placeholder="Password" name="password" value={ form.password } onChange={handleFormChange} type="password" />
          <input className="form-control mb-1" placeholder="Confirm password" name="confirm" value={ form.confirm } onChange={handleFormChange} type="password" />
          <button onClick={ handleSubmit } className="btn-full">{loading ? "Registering..." : "Register"}</button>
          <small className="text-xs">By registering you agree with out <Link to="">Terms of Service</Link> & <Link to="">Privacy Policy</Link></small>
          <div className="b-t-1 mt-1">
          <label className="flex center mt-1"> Or continue with</label>
            <button className="btn-full social-btn-google mt-1"><i className="fa-brands fa-google"></i></button>
          </div>
        </div>
        </div>
      </div>
    </>
  );
}

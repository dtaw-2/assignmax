import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/AuthContext";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);
  const { getUser } = useUser();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    password: ""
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

    if (form.password.trim() === "") {
      setError("Password cannot be empty");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ username: form.username, password: form.password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error);
        return;
      }

      setSuccess(data.success);
      await getUser();
    } catch (err) {
      console.error("Error: ", err);
    } finally {
      setLoading(false);
      navigate("/dashboard");
    }
  }
  return (
    <>
      <div className="flex center">
        <div className="w-full max-w-md">
        <div className="card p-3">
          <h3>Login</h3>
          <input className="form-control mb-1" placeholder="Username" name="username" value={ form.username } onChange={handleFormChange} type="text" />
          <input className="form-control mb-1" placeholder="Password" name="password" value={ form.password } onChange={handleFormChange} type="password" />
          <div className="mb-1 flex align-center"><input id="remember" type="checkbox" /> <label htmlFor="remember">Remember me</label></div>
          <button onClick={ handleSubmit } className="mb-2 btn-full">{loading ? "Logging in..." : "Login"}</button>
          <div className="b-t-1">
          <label className="flex center mt-1"> Or continue with</label>
          <button className="btn-full social-btn-google mt-1"><i className="fa-brands fa-google"></i></button>
          </div>
        </div>
        </div>
      </div>
    </>
  );
}

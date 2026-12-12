import { useNavigate } from "react-router-dom";
import Logo from "../assets/Calendar.png"
import { useState } from "react";
import { useUser } from "../context/AuthContext.jsx";

export default function AddAssignment() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);
  const { user } = useUser();
  const goBack = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    course: "",
    date: ""
  })

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value,
    });

  }

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/addAssignment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ user_id: user?.id, title: form.title, description: form.description, course: form.course, date: form.date })
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error);
        return;
      }
      setSuccess(data.success);
    } catch (err) {
      console.error("Error: ", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="p-2">
        <div className="w-full max-w-6xl mx-auto">
              <div className="card">
              <div className="row">
              <div className="flex-1">
                <div className="p-2">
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
                  <input className="form-control mb-1" placeholder="Title" name="title" value={ form.title } onChange={ handleFormChange } type="text" />
                  <textarea className="form-control block mb-1 h-8" name="description" value={ form.description } onChange={ handleFormChange } placeholder="Description"></textarea>
                  <input className="form-control mb-1" placeholder="Course" name="course" value={ form.course } onChange={ handleFormChange } type="text" />
                  <input className="form-control mb-1" placeholder="Due date" name="date" value={ form.date } onChange={ handleFormChange } type="date" />

                  <div className="flex gap-2"><button onClick={handleSubmit} className="btn-full">{loading ? "Adding..." : "Add"}</button><button className="btn-full secondary" onClick={() => goBack(-1)}>Back</button></div>
                </div>
                </div>
                <div className="flex-1 flex center">
                <img src={ Logo } className="h-8" />
                </div>
              </div>
            </div>
            </div>
          </div>
    </>
  );
}

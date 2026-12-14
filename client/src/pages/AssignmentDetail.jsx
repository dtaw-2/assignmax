import { Navigate, useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useUser } from "../context/AuthContext.jsx"
import Logo from "../assets/Document.png"
import AssignmentItemUpdate from "../components/AssignmentItemUpdate.jsx";
import DeleteAssignmentItem from "../components/DeleteAssignmentItem.jsx";
import AddFolderItem from "../components/AddFolderItem.jsx";

export default function AssignmentDetail() {
  const [item, setItem] = useState(null);
  const { user } = useUser();
  const { id } = useParams();
  const goBack = useNavigate();
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [folder_id, setFolderId] = useState("");
  const [notFound, setNotFound] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    course: "",
    date: "",
    status: "",
    visibility: "",
  });

  // Fetch assignment
  useEffect(() => {
    if (!id) return;

    const fetchAssignment = async () => {
      try {
        const res = await fetch(`/api/getAssignment/${id}`);

        const data = await res.json();
        setNotFound(false);

        if (res.ok && !data) {
          setNotFound(true);
        }

        if (!res.ok) {
          console.log(data.error);
          return;
        }

        setItem(data);
      } catch (err) {
        setError(err);
      }
    };

    fetchAssignment();
  }, [id]);

  // Populate form with existing assignment information
  useEffect(() => {
    if (!item) return;

    setForm({
      title: item.title ?? "",
      description: item.description ?? "",
      course: item.class ?? "",
      date: item.dueDate ?? "",
      status: item.status ?? "",
      visibility: item.visibility ?? "",
    });
  }, [item]);

  useEffect(() => {
    if (!id) return;
    const fetchFolder = async () => {
      try {
        const res = await fetch(`/api/getAssignmentFolder?assignment_id=${id}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json"
          },
        })
        const data = await res.json();
        setFolderId(data.folder_id)

        if (!res.ok) {
          setError("Could not get folder.");
          console.error(data.error);
        }
      } catch (err) {
        console.error(err);
      }
    }
    fetchFolder();
  }, [id]);

  // input changes
  const handleFormUpdate = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // update assignment
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const update = await AssignmentItemUpdate({
        id,
        values: form,
      });
      setItem(update);

      if (folder_id) {
        const res = await fetch("/api/addFolderItems", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            assignment_id: id,
            folder_id: folder_id
          })
        });

        const data = await res.json();

        if (!res.ok) {
          console.error(data.error)
        }
      }
      setSuccess("Updates have been saved");
    } catch (err) {
      console.error(err);
      setError("There was an issue saving your updates.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const remove = await DeleteAssignmentItem({ id });
      setSuccess("Assignment has been removed");
    } catch (err) {
      console.error(err);
      setError("There was an issue removing your assignment.");
    } finally {
      setLoading(false);
      goBack("/dashboard")
    }
  };


  if (!id) return setError('Missing assignment ID.');

  if (item?.user_id !== user?.id && item?.visibility === "PRIVATE" || notFound) {
    return <Navigate to="/404" replace/>
  }

  return (
    <>
      <div className="p-2">
        <div className="w-full max-w-6xl mx-auto">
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
          <div className="flex between mb-1">
            <div></div>
          </div>
          <div className="row gap-4 mb-2">
          <div className="flex-2">
              <div className="card p-2">
                <div className="flex">
                  <div className="flex-1">
                    <label>Title</label>
                    <input className="form-control mb-1" name="title" value={ form.title } onChange={handleFormUpdate} placeholder={item?.title} type="text"/>
                    <label>Description</label>
                    <textarea className="form-control block h-8 mb-1" name="description" value={ form.description } onChange={handleFormUpdate} placeholder={item?.description} />
                    <label>Course</label>
                    <input className="form-control mb-1" name="course" value={ form.course } onChange={handleFormUpdate} placeholder={item?.class} type="text" />
                    <label>Due Date</label>
                    <input className="form-control mb-1" name="date" value={form.date} onChange={handleFormUpdate} type="date" />
                    <label>Status</label>
                    <select className="form-control mb-1" name="status" value={ form.status } onChange={handleFormUpdate}>
                      <option value="NOTSTARTED">NOT STARTED</option>
                      <option value="INPROGRESS">IN PROGRESS</option>
                      <option value="COMPLETED">COMPLETED</option>
                    </select>
                    <label>Visibility</label>
                    <select className="form-control mb-1" name="visibility" value={ form.visibility } onChange={handleFormUpdate}>
                      <option value="PRIVATE">PRIVATE</option>
                      <option value="PUBLIC">PUBLIC</option>
                    </select>
                    <AddFolderItem
                      folder_id={folder_id}
                      setFolderId={setFolderId}
                    />
                    <div className="flex gap-2">{item?.user_id === user?.id && (<><button className="btn-full" onClick={handleUpdate}>{ loading ? "Saving..." : "Save"}</button></>)} {item?.user_id === user?.id && (
                      <>
                        <button className="btn-full danger" onClick={ handleDelete }>
                          Delete
                        </button>
                      </>)}<button className="btn-full secondary" onClick={() => goBack(-1)}>Back</button></div>
                  </div>
                  <div className="flex-1 flex center">
                    <img src={ Logo } className="h-8" />
                  </div>
                </div>
            </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

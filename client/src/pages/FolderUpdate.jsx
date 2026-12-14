import { Navigate, useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useUser } from "../context/AuthContext.jsx";
import DeleteFolder from "../components/DeleteFolder.jsx";
import ChangeFolder from "../components/ChangeFolder.jsx";
import Logo from "../assets/Folder.png"

export default function FolderUpdate() {
  const [item, setItem] = useState(null);
  const { user } = useUser();
  const { id } = useParams();
  const goBack = useNavigate();
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    visibility: "",
  });

  // Fetch assignment
  useEffect(() => {
    if (!id) return;

    const fetchFolder = async () => {
      try {
        const res = await fetch(`/api/getFolder/${id}`);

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

    fetchFolder();
  }, [id]);

  // Populate form with existing folder information
  useEffect(() => {
    if (!item) return;

    setForm({
      title: item.title ?? "",
      description: item.description ?? "",
      visibility: item.visibility ?? "",
    });
  }, [item]);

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
      const update = await ChangeFolder({
        id,
        values: form,
      });
      setItem(update);
      setSuccess("Updates have been saved");
    } catch (err) {
      console.error(err);
      setError("There was an issue saving your updates.");
    } finally {
      setLoading(false);
    }
  };

  //folder deletion
  const handleDelete = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const remove = await DeleteFolder({ id });
      setSuccess("Folder has been removed");
    } catch (err) {
      console.error(err);
      setError("There was an issue deleting your folder.");
    } finally {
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
          <div className="row gap-4 mb-2">
          <div className="flex-2">
              <div className="card p-2">
                <div className="flex">
                  <div className="flex-1">
                    <label>Title</label>
                    <input className="form-control mb-1" name="title" value={ form.title } onChange={handleFormUpdate} placeholder={item?.title} type="text"/>
                    <label>Description</label>
                    <textarea className="form-control block h-8 mb-1" name="description" value={ form.description } onChange={handleFormUpdate} placeholder={item?.description} />
                    <label>Visibility</label>
                    <select className="form-control mb-1" name="visibility" value={ form.visibility } onChange={handleFormUpdate}>
                      <option value="PRIVATE">PRIVATE</option>
                      <option value="PUBLIC">PUBLIC</option>
                    </select>
                    <div className="flex gap-2">
                      {item?.user_id === user?.id && (
                        <>
                          <button className="btn-full" onClick={handleUpdate}>
                            {loading ? "Saving..." : "Save"}
                          </button>
                          <button className="btn-full danger" onClick={handleDelete}>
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

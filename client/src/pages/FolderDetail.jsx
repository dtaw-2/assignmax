import { Navigate, useParams, useNavigate, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useUser } from "../context/AuthContext.jsx"
import DeleteFolder from "../components/DeleteFolder.jsx";
import FolderItem from "../components/FolderItem.jsx";

export default function FolderDetail() {
  const [folder, setFolder] = useState(null);
  const { user } = useUser();
  const { id } = useParams();
  const goBack = useNavigate();
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  // Fetch assignment
  useEffect(() => {
    if (!id) return;

    const fetchFolder = async () => {
      try {
        const res = await fetch(`/api/getFolder/${id}`);

        const data = await res.json();

        if (!res.ok) {
          console.log(data.error);
          return;
        }

        setFolder(data);
      } catch (err) {
        setError(err);
      }
    };

    fetchFolder();
  }, [id]);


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
      setLoading(false);
      goBack(-1)
    }
  };


  if (!id) return setError('Missing folder ID.');

  if (folder?.user_id !== user?.id && folder?.visibility === "PRIVATE") {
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
          <div className="flex align-center between mb-1">
            <div className="text-bold">{ folder?.title }</div>
            <div className="flex gap-2">
              <button className="secondary" onClick={() => goBack(-1)}><i className="fa-solid fa-right-to-bracket"></i></button>
              {folder?.user_id === user?.id && (
                <>
                  <Link to={`/folder/update/${id}`}><button className="success"><i className="fa-solid fa-pen-to-square"></i></button></Link>
                  <button className="danger" onClick={handleDelete}>{loading ? "Deleting.." : <i className="fa-solid fa-folder-minus"></i>}</button>
                </>
              )}
            </div>
          </div>
          <div className="row gap-4 mb-2">
          <div className="flex-2">
              <div className="card p-2">
                <div className="flex">
                  <FolderItem id={ id }></FolderItem>
                </div>
            </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

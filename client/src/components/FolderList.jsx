import { useState, useEffect } from "react";
import { useUser } from "../context/AuthContext.jsx";
import { Link } from "react-router-dom";

export default function FolderList() {
  const { user } = useUser();
  const [folderList, setFolderList] = useState([]);
  useEffect(() => {
    if (!user?.id) return;

    const fetchFolders = async () => {
      try {
        const res = await fetch(`/api/getFolderList?user=${user?.id}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json"
          }
        });
        const data = await res.json();
        setFolderList(data);

        if (!res.ok) {
          console.log(data.error);
          return;
        }
      } catch (err) {
        console.error(err);
      }
    }

    fetchFolders();
  }, [user?.id])

  return (
    <>
    <div className="p-2">
        <div className="grid grid-cols-2 md-grid-cols-4 lg-grid-cols-6 gap-4">
          {folderList.length === 0 && <div className="text-muted">No folders found.</div>}
          {folderList.map((folder) => (
            <Link to={`/folder/${folder.id}`} key={folder.id}>
              <div className="card flex-1">
              <div className="bg-blue text-white w-full text-center p-4 rounded-top-md text-lg"><i className="fa-solid fa-folder"></i></div>
          <div className="p-1 w-full">
            <div className="flex align-center between"><div className="text-sm w-full truncate">{folder.title}</div></div>
          </div>
          </div>
        </Link>
      ))}
      </div>
    </div>
    </>
  );
}

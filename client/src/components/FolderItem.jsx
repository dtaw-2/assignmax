import { useState, useEffect } from "react";
import { Link } from "react-router-dom"

export default function FolderItem({ id }) {
  const [item, setItem] = useState([]);

  useEffect(() => {
  const findFolderItems = async () => {
    try {
      if (!id) return;
      const res = await fetch(`/api/getFolderItems?folder_id=${id}`, {
        method: "GET",
        headers: {
          "content-type": "application/json"
        }
      })
      const data = await res.json();
      setItem(data);
      if (!res.ok) {
        console.log(data.error);
        return;
      }
    } catch (err) {
        console.error(err);
    }
  }
    findFolderItems();
  }, [id])

  return (
    <>
      {item.length === 0 && <div className="text-muted">No assignments found in this folder.</div>}
      <div className="grid grid-cols-2 md-grid-cols-4 lg-grid-cols-6 gap-4">
      {item.map((folderItem, id) => (
              <Link to={`/assignment/${folderItem.assignment.id}`} key={id}>
                <div className="card flex-1">
                  {folderItem.assignment.status === "NOTSTARTED" && (
                    <>
                      <div className="bg-grey text-white w-full text-center p-4 rounded-top-md text-lg"><i className="fa-solid fa-file"></i></div>
                    </>
                  )}

                  {folderItem.assignment.status === "INPROGRESS" && (
                    <>
                      <div className="bg-yellow text-white w-full text-center p-4 rounded-top-md text-lg"><i className="fa-solid fa-hourglass"></i></div>
                    </>
                  )}

                  {folderItem.assignment.status === "COMPLETED" && (
                    <>
                      <div className="bg-green text-white w-full text-center p-4 rounded-top-md text-lg"><i className="fa-solid fa-circle-check"></i></div>
                    </>
                  )}
            <div className="p-1 w-full">
              <div className="flex align-center between"><div className="text-sm w-full truncate">{folderItem.assignment.title}</div></div>
            </div>
            </div>
          </Link>
      ))}
      </div>
    </>
  );
}

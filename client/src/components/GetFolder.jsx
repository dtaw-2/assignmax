import { useEffect, useState } from "react";
import { useUser } from "../context/AuthContext.jsx"


export default function GetFolder() {
  const [ folder, setFolder ] = useState([]);
  const { user } = useUser();

  useEffect(() => {
    const fetchFolder = async () => {
      try {
        const res = await fetch(`/api/getFolderList?user=${user?.id}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json"
          }
        });
        const data = await res.json();
        setFolder(data);

        if (!res.ok) {
          console.log(data.error);
          return;
        }
      } catch (err) {
        console.error(err);
      }
    }
    fetchFolder();
  }, [user?.id]);

  return (
    <>
      {folder.map((item, id) => (
          <option key={id} value={item.id}>{item.title}</option>
      ))}
    </>
  );
}

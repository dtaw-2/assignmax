import { useState, useEffect } from "react";
import { useUser } from "../context/AuthContext.jsx";
import { Link } from "react-router-dom";

export default function AssignmentList() {
  const { user } = useUser();
  const [assignList, setAssignList] = useState([]);
  useEffect(() => {
    if (!user?.id) return;

    const fetchAssignments = async () => {
      try {
        const res = await fetch(`/api/getAssignmentList?user=${user?.id}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json"
          }
        });
        const data = await res.json();
        setAssignList(data);

        if (!res.ok) {
          console.log(data.error);
          return;
        }
      } catch (err) {
        console.error(err);
      }
    }

    fetchAssignments();
  }, [user?.id])

  return (
    <>
    <div className="p-2">
        <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-3 gap-4">
          {assignList.length === 0 && <div className="text-muted">No assignments found.</div>}
          {assignList.map((assignment) => (
            <Link to={`/assignment/${assignment.id}`} key={assignment.id}>
        <div className="card flex-1">
          {assignment.status === "NOTSTARTED" && (
            <>
              <div className="bg-grey text-white w-full text-center p-4 rounded-top-md text-lg"><i className="fa-solid fa-file"></i></div>
            </>
          )}

          {assignment.status === "INPROGRESS" && (
            <>
              <div className="bg-yellow text-white w-full text-center p-4 rounded-top-md text-lg"><i className="fa-solid fa-hourglass"></i></div>
            </>
          )}

          {assignment.status === "COMPLETED" && (
            <>
              <div className="bg-green text-white w-full text-center p-4 rounded-top-md text-lg"><i className="fa-solid fa-circle-check"></i></div>
            </>
          )}
          <div className="p-1 w-full">
            <div className="flex align-center between"><div className="text-sm w-half truncate">{assignment.title}</div><div className="text-xs text-muted text-bold"><i className="fa-solid fa-calendar-days"></i> {assignment.dueDate}</div></div>
          </div>
          </div>
        </Link>
      ))}
      </div>
    </div>
    </>
  );
}

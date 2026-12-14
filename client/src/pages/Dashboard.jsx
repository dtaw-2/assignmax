import { Outlet, useNavigate } from "react-router-dom"
import { useUser } from "../context/AuthContext"

export default function Dashboard() {
  return (
    <>
      <Outlet />
    </>
  );
}

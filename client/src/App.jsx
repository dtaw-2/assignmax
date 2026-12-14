import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import AssignmentDetail from "./pages/AssignmentDetail.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import Landing from "./pages/Landing.jsx";
import Login from "./pages/Login.jsx";
import Logout from "./pages/Logout.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Home from "./pages/Home.jsx";
import AddAssignment from "./pages/AddAssignment.jsx";
import AddFolder from "./pages/AddFolder.jsx";
import FolderDetail from "./pages/FolderDetail.jsx";
import FolderUpdate from "./pages/FolderUpdate.jsx";
import { ProtectedRoutes, RestrictedRoutes } from "./components/Routing.jsx";

// this is basically a map, tells which page to show for each url
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route element={<RestrictedRoutes />} >
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
        </Route>
        <Route element={<ProtectedRoutes />} >
        <Route path="/dashboard" element={<Dashboard />} >
          <Route index element={<Home />} />
            <Route path="add" element={<AddAssignment />} />
            <Route path="add/folder" element={<AddFolder />} />
        </Route>
          <Route path="/assignment/:id" element={<AssignmentDetail />} />
          <Route path="/folder/:id" element={<FolderDetail />} />
          <Route path="/folder/update/:id" element={<FolderUpdate />} />
        </Route>
        <Route path="/logout" element={<Logout />} />
        <Route path="*" element={<NotFoundPage />} />
        <Route path="/404" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

import GetFolder from "./GetFolder.jsx";

export default function AddFolderItem({ folder_id, setFolderId }) {
  return (
    <>
      <label>Folder</label>
      <select className="form-control mb-1" name="folder" value={folder_id} onChange={(e) => setFolderId(e.target.value)}>
        <option value="">Select a folder</option>
         <GetFolder/>
      </select>
    </>
  );

}

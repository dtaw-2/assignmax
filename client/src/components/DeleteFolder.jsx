export default async function DeleteFolder({ id }) {
          const res = await fetch(`/api/deleteFolder/${id}`, {
            method: "DELETE",
          });
          const data = await res.json();

          if (!res.ok) {
            console.log(data.error);
            return;
          }
    return data;

}

export default async function DeleteAssignmentItem({ id }) {
        const res = await fetch(`/api/deleteAssignment/${id}`, {
          method: "DELETE",
        });
        const data = await res.json();

        if (!res.ok) {
          console.log(data.error);
          return;
        }
  return data;
}
